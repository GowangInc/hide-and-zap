#!/usr/bin/env python3
"""Install verified GitHub main game assets without touching the development checkout."""
import ctypes
import hashlib
import json
import os
from pathlib import Path
import sys
import urllib.request
import uuid

REPO = 'GowangInc/hide-and-zap'
API = f'https://api.github.com/repos/{REPO}'
HEADERS = {'User-Agent': 'hide-and-zap-fleet-updater', 'Accept': 'application/vnd.github+json'}


def fetch(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=HEADERS), timeout=30) as response:
        return response.read()


def update(destination):
    destination = Path(destination)
    if not destination.is_absolute() or destination.name != 'hide-and-zap' or not destination.parent.is_dir():
        raise ValueError('Expected an absolute existing parent and a hide-and-zap destination')
    parent = destination.parent.resolve()
    destination = parent / destination.name
    releases = parent.parent / '.hide-zap-releases'
    releases.mkdir(exist_ok=True)
    revision = json.loads(fetch(f'{API}/commits/main'))['sha']
    if len(revision) != 40 or any(c not in '0123456789abcdef' for c in revision):
        raise ValueError('Invalid revision')
    release = releases / revision
    if destination.is_symlink() and destination.resolve() == release and (release / '.revision').read_text() == revision:
        print(f'Already current: {revision}')
        return
    tree = json.loads(fetch(f'{API}/git/trees/{revision}'))['tree']
    files = {e['path']: e['sha'] for e in tree if e['type'] == 'blob' and '/' not in e['path'] and e['path'].endswith(('.js', '.css', '.html', '.json', '.svg', '.png'))}
    if not {'index.html', 'sw.js', 'game.js', 'manifest.json'} <= files.keys():
        raise ValueError('Incomplete release tree')
    release.mkdir(exist_ok=True)
    for name, expected in files.items():
        current = destination / name
        data = current.read_bytes() if current.is_file() and name != 'sw.js' else b''
        digest = hashlib.sha1(f'blob {len(data)}\0'.encode() + data).hexdigest()
        if digest != expected:
            data = fetch(f'https://raw.githubusercontent.com/{REPO}/{revision}/{name}')
            digest = hashlib.sha1(f'blob {len(data)}\0'.encode() + data).hexdigest()
        if digest != expected:
            raise ValueError(f'Blob mismatch: {name}')
        if name == 'sw.js':
            if data.count(b'BUILD_REVISION') != 1:
                raise ValueError('Missing service worker revision marker')
            data = data.replace(b'BUILD_REVISION', revision.encode())
        (release / name).write_bytes(data)
    (release / '.revision').write_text(revision)
    link = parent / ('.hide-zap-switch-' + uuid.uuid4().hex)
    link.symlink_to(release)
    if destination.is_symlink() or not destination.exists():
        os.replace(link, destination)
    elif destination.is_dir():
        # Exchange preserves the original directory under the switch name.
        libc = ctypes.CDLL(None, use_errno=True)
        if libc.renameat2(-100, os.fsencode(link), -100, os.fsencode(destination), 2):
            raise OSError(ctypes.get_errno(), 'Unable to exchange game release')
    else:
        raise ValueError('Unexpected destination type')
    print(f'Installed {revision} at {destination}')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit('usage: update.py /absolute/path/to/hide-and-zap')
    update(sys.argv[1])
