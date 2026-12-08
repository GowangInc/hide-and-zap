// Chinese copy is keyed by the same named lookout, robot and paired hiding spots as the English tour.
const ZH = (()=>{
  const text={
    'Menu':'菜单','Field notes':'搜寻笔记','Close':'关闭','Search view':'搜寻视野','Robots to find':'待寻找的机器人',
    'Route':'关卡路线','Blasters':'发射器','Sound off':'音效：关','Sound on':'音效：开','Install game':'安装游戏','Exit full screen':'退出全屏','Full screen':'全屏',
    'Effects off':'音效：关','Effects on':'音效：开','Music off':'音乐：关','Music on':'音乐：开',
    'More options':'更多选项','Settings':'设置','Enter a code':'输入代码','Apply':'应用','Code not recognized.':'无法识别此代码。',
    'Graphic effects are on for this visit.':'本次游玩已开启血腥效果。','Turn off graphic effects':'关闭血腥效果',
    'Zoom out':'缩小','Zoom in':'放大','Field report':'查看结果','Fire':'发射','Drag to aim · Tap to shoot · Hold Fire to repeat':'拖动瞄准 · 轻点画面射击 · 按住「发射」连发','Drag to aim · Tap to shoot':'拖动瞄准 · 轻点画面射击','Drag to look · Zoom to tag':'拖动环顾 · 放大瞄准',
    'Drag to aim · Click to fire':'拖动瞄准 · 单击发射','Drag to aim · Click or hold Space to fire':'拖动瞄准 · 单击发射或按住空格连发','Click once to fire.':'单击发射一次。','Click once or hold Space for continuous fire.':'单击发射一次，按住空格键可连发。',
    'Not a target':'这不是目标','A townsperson ducked out of the way. Aim at robots only.':'居民闪开了。请只瞄准机器人。',
    'Found':'已找到','Give me a clue':'给我一个提示','Lookout route':'关卡路线','Replay':'重玩','Resume':'继续','Search':'开始寻找','Locked':'未解锁',
    'Semi-auto':'半自动','Automatic':'全自动','Tap the scene to fire at the crosshair.':'轻点画面，向准星瞄准的位置发射。','Tap for one shot. Hold Fire with one finger and drag with another to aim.':'轻点画面发射一次。一根手指按住「发射」连发，另一根手指拖动瞄准。','In use':'使用中','Select':'选择',
    'The 3D view was interrupted. Reload the page to try again.':'3D 画面已中断。请刷新页面再试一次。','A WebGL 2 browser is needed for the 3D view. Try an up-to-date Chrome or Safari.':'3D 画面需要支持 WebGL 2 的浏览器。请使用新版 Chrome 或 Safari。',
    'CIDER PRESS':'榨汁机','PIPKIN ORCHARD':'苹果园','FARM SHOP':'农场商店','PROVISIONS':'杂货铺','TEA ROOM':'茶室','WAITING':'候车室','MERIDIAN':'子午线','WREN':'鹪鹩林',
    Courier:'快递员',Sprinter:'飞毛腿',Gardener:'园丁',Crawler:'爬行者',Lamplighter:'点灯人',Unicycle:'独轮车手',Diver:'潜水员',Surveyor:'测量员',Lookout:'瞭望员',
    'Clockwork porter':'发条送货员','Peaked cap, lens visor and a brass winding key on one shoulder':'戴着鸭舌帽，眼前有镜片，一侧肩头露着黄铜发条钥匙',
    Nautilus:'鹦鹉螺机器人','Spiral shell and two bright fins':'螺旋形外壳，两片亮色鳍',
    Raptor:'迅猛龙机器人','Long striped tail and spring-jointed legs':'条纹长尾巴，腿上装着弹簧',
    Ballerina:'芭蕾舞机器人','Petal skirt and a brass crown':'花瓣裙和黄铜皇冠',
    'Check the loose deliveries on the left for a cap and a brass winding key.':'看看左边待送的货物旁，谁戴着帽子，肩上还有黄铜发条钥匙？',
    'Check the loose deliveries on the right for a cap and a brass winding key.':'看看右边待送的货物旁，谁戴着帽子，肩上还有黄铜发条钥匙？',
    'Rust-orange backpack and square shoulders':'锈橙色背包，方方的肩膀','Blue-green armor and one sweeping antenna':'蓝绿色外壳，一根弯天线','Terracotta skirt and two green fronds':'陶土色裙边，两片绿叶','Low slate shell on four angled legs':'矮矮的石色外壳，四条向外伸的腿','Amber ribs, three lenses, and a crown loop':'琥珀色外框，三个镜头，顶部有提环','Oversized wheel with a brass viewfinder':'一只大轮子，上面装着黄铜取景器','Round coral helmet and a single blue porthole':'珊瑚色圆头盔，一扇蓝色舷窗','Cream capsule, eye stripe, and twin teal tanks':'浅色胶囊形机身，眼部有一道横纹，两侧各有一个青色罐子','Wide lilac head, tall tripod, and one large lens':'宽宽的淡紫色脑袋，高高的三脚架，一个大镜头',
  };
  const worlds={
    'Pipkin Orchard':['皮普金果园','苹果汁小径','四个机器人藏在榨汁场周围。有一个打扮成了送货员。先看清它肩上的黄铜发条钥匙，再标记它。',{
      Knot:['木结','小路和榨汁棚之间，有个木箱比旁边的箱子高一层。','看看榨汁场左边的木箱。'],Drip:['水滴','看看风车前小路上的洒水壶。','筒仓旁有个蓝绿色外壳，上面伸出一根弯天线。'],Potter:['陶陶','找找淡紫色小屋外的花盆。','看看淡紫色小屋另一侧的花盆。'],Flint:['燧石','沿着矮石墙找，留意一块石头叠在另一块上的地方。','看看矮石墙远端的后面。']}],
    'Lantern Quay':['灯笼码头','晚班渡船','五个小家伙混进了这批晚班货物。看看挂着的灯、叠起来的箱子和水边的浮标。',{
      Wick:['灯芯','看看茶铺门前挂着的灯。','右侧遮阳棚附近有一位头顶带环的点灯人。'],Hitch:['绳结','右侧栈桥的绳索之间有个线轴。','看看右侧栈桥远端的线轴。'],Stow:['小货箱','左侧卸货处有个木箱，搁在其他货物上面。','看看左侧卸货处靠前边缘的箱子。'],Urn:['小陶罐','右边店铺外有个高花架，看看上面的植物。','看看离渡船台阶最近的长凳上的植物。'],Float:['浮浮','渡船台阶前的浮标中，有一个带蓝色舷窗。','看看短栈桥尽头的那簇浮标。']}],
    'Moonsoil Gardens':['月壤花园','夜间温室','找找工作台、地面和温室内的架子。如果玻璃挡住了机器人，先打碎那一块，再透过缺口瞄准。',{
      Spore:['孢子','抬头看看温室里的叶丛。','看看温室内部左边的高架。'],Slate:['板岩','找找左边粉色蘑菇和石头之间的空隙。','看看左边粉色蘑菇丛的后面。'],Reel:['卷卷','找到带软管的水箱，再检查附近的卷轴。哪个有大轮子和取景器？','水箱前方的地上盘着软管，看看旁边的卷轴。'],Dials:['表盘','右边高架上的标本仪表之间，露出了一个宽脑袋。','看看右边离你较近的矮标本台。'],Fern:['小蕨','看看左边工作台上哪只花盆长着两片绿叶。','温室左侧外面有一张小工作台。'],Capsule:['胶囊','前排罐子里，有一个两侧各带一个青色小罐。','看看右边那排罐子的中间。']}],
    'Bramble Station':['荆棘车站','支线铁路','站台上摆着一排排等着装车的行李。有几件可没打算坐火车。',{
      Caddy:['提箱','看看左侧站台长凳旁的行李。','看看中央小路右端附近的地面。'],Signal:['信号','检查右侧站台上的仪表。','站台最左边有个淡紫色的宽脑袋。'],Porter:['搬运工','看看右边长凳上的圆筒。','找找左边长凳上的罐子。'],Glim:['微光','左侧站台边缘有一盏位置很低的灯。','低头看看右侧站台的边缘。']}],
    'Copperglass Bazaar':['铜彩集市','彩棚小巷','穿过水果摊和彩棚之间的空隙，仔细看看摊前地上摆着的物件。',{
      Copper:['小铜','看看中间那排水果摊左边。','看看右侧摊位前的花盆。'],Bolt:['螺栓','找找中间两个摊位之间的空当。','看看最左边入口旁。'],Woven:['编编','右侧遮阳棚之间放着一个线轴。','找找中央偏左的空巷。'],Saffron:['番红花','条纹遮阳棚前有一盏矮灯。','看看最右边巷子里的灯笼。'],Olive:['橄榄','右边的巷子里有把洒水壶。','左边水果摊外面放着一把壶。']}],
    'Tidemill Lock':['潮汐船闸','运河码头','看看两岸和小货运栈桥，留意绳索和浮标之间有没有东西在动。',{
      Moor:['系缆','看看左边装货栈桥上的绳圈。','看看右边装货栈桥上的绳圈。'],Lead:['小铅坠','找找水道右半边的浮标。','找找水道左半边的浮标。'],Latch:['门闩','左岸桥前有个仪表。','看看右岸桥前的仪器。'],Winch:['绞盘','检查右边装货栈桥上的货物。','检查左边装货栈桥上的货物。'],Silt:['泥沙','找找左岸近处的石堆。','找找右岸近处的石堆。']}],
    'Saltwind Observatory':['盐风天文台','子午线天线阵','天线仰望天空。地上的测量仪器中，却有几个正悄悄望着你。',{
      Meridian:['子午线','看看圆顶建筑右边的仪表。','圆顶前小路的左边有个仪器。'],Dustcap:['防尘帽','找找前方小路左边缘的圆筒。','看看右边小望远镜的旁边。'],Flake:['岩片','看看右侧天线下方的石堆。','找找左边天线附近的石堆。'],Crank:['摇柄','找找左侧天线前方的卷轴。','右边的小路旁有个卷轴。']}],
    'Quiet Kiln':['静窑工坊','烧陶小院','窑炉还是热的。看看陶艺工作台和等待入窑的陶器。',{
      Ochre:['赭石','看看最左边陶艺台上的花盆。','沿着右边的大工作台找找。'],Bisque:['素坯','中间偏右的陶器里有个圆筒。','看看中间偏左工作台上带花纹的圆筒。'],Brick:['小砖','找找左侧窑炉和工作台之间。','看看右边两张工作台之间的石头。'],Tongs:['火钳','最右边的陶艺台前有把壶。','最左边的工作台前放着一把壶。'],Cinder:['余烬','两个窑炉之间有盏矮灯。','看看左边工作台外侧的灯笼。']}],
    'Rainwick Rooftops':['雨巷屋顶','晾衣绳之间','雨中的屋顶有些朦胧。看看通风口旁边和晾衣绳下面。',{
      Gutter:['雨槽','中央通风口左边有把洒水壶。','找找右边晾衣绳下面。'],Damp:['湿漉漉','右侧几个通风口之间有个卷轴。','找找靠近左墙的卷轴。'],Wren:['小鹪鹩','看看第一根晾衣绳的角落。','最后一根晾衣绳下面藏着一个箱子。'],Plink:['叮咚','中央通风口前有盏小灯。','看看左侧矮墙旁的小灯。'],Rim:['轮缘','右边屋顶边缘附近有个圆筒。','找找露台左边的圆筒。']}],
    'Wrenwood Crossing':['鹪鹩林渡口','林间木桥','小河把两岸分开了。仔细看看桥边那些像是路人落下的东西。',{
      Loam:['泥团','找找左岸近处散落的石头。','看看右岸低矮的石头。'],Lintel:['横梁','左边上桥的小路旁有个箱子。','右边上桥的小路旁有个箱子。'],Twig:['小枝','找找桥右侧的花盆。','看看左边最近的蘑菇旁的花盆。'],Midge:['小飞虫','左边桥头前面有盏矮灯。','右边桥头前面有盏矮灯。']}],
    'Frostlight Depot':['霜光车站','末班列车','雪花被风吹得斜斜的。看看铁轨前面，再沿长凳找一找。',{
      Mitten:['手套','看看撒过融雪盐的站台左侧。','找找站台的右端。'],Hoarfrost:['白霜','检查右侧长凳上的圆筒。','检查左侧长凳上的圆筒。'],Flue:['烟道','看看最近的牌子右边的矮灯。','找找左侧座位前的地面。'],Track:['轨迹','右边的站台上有个卷轴，离站台边缘有一点距离。','沿站台后缘向左找卷轴。'],Rime:['雾凇','开阔站台最左端有个小仪表。','看看右边最后一盏灯外侧的仪表。']}],
    'Firefly Conservatory':['流萤温室','傍晚巡游','从前方的水池找起，再看看玻璃旁的高架。',{
      Lumen:['流光','看看左边倒影池的外沿。','看看右边倒影池的外沿。'],Viridian:['翠绿','左侧水池后面有张长凳。','右侧水池后面有张长凳。'],Specimen:['标本','看看最右边的标本台。','看看最左边的标本台。'],Reed:['芦苇','右侧水池的内沿有把壶。','左侧水池的内沿有把壶。'],Jade:['青玉','找找园中小路右侧的花丛。','找找园中小路左侧的花丛。'],Chime:['风铃','左侧翼楼和主温室之间有个仪表。','右侧翼楼和主温室之间有个仪表。']}],
    'Pearlglass Reef':['珍珠珊瑚礁','潮水之下','看看珊瑚丛、潜水装备和沉船的木骨架之间。有些小家伙游起来像鱼。',{
      Pearl:['珍珠','看看珊瑚礁左半边的贝壳。'],Tidepool:['潮池','找找右侧的潜水浮标。'],Gaugefin:['表盘鳍','检查沉船和中央水道附近的打捞装备。'],Barnacle:['藤壶','看看近处沙地上的小石堆。']}],
    'Fernback Valley':['蕨背山谷','琥珀挖掘场','温顺的大恐龙在化石后面觅食。看看挖掘场和蕨丛，找找一条小金属尾巴。',{
      Ticktail:['滴答尾','在挖掘场旁的岩阶上找条纹尾巴。'],Amber:['琥珀','看看山谷右边的琥珀色石头。'],Fiddlehead:['卷叶','看看低处小路边的嫩蕨。'],Excavator:['挖挖','沿小路的远端找找挖掘装备。']}],
    'Rosecrown Court':['玫瑰王冠城堡','皇家花园','在玫瑰、喷泉和城堡大门之间找出上了发条的宾客。有一个穿着花瓣裙跳舞。',{
      Pirouette:['旋旋','在玫瑰花坛旁找找跳舞的小家伙。'],Posy:['花束','看看城堡前小路两旁的花盆。'],Regalia:['金饰','看看大门和喷泉旁的装饰。'],Gilt:['镀金','看看庭院边缘的矮灯。']}],
  };
  text['Look on the raised landing at the back of the scene.']='看看场景深处的高台。';
  text['Look beside the equipment nearest the lookout.']='看看离你最近的设备旁边。';
  text['Search the loose objects on your right.']='在右边摆放的物品中找一找。';
  text['Search the loose objects on your left.']='在左边摆放的物品中找一找。';
  for(const level of SCENES.levels){
    const [place,district,brief,robots]=worlds[level.name];
    text[level.name]=place;text[level.district]=district;text[level.brief]=brief;
    for(const [a,b] of level.pairs){const [name,first,second]=robots[a.name];text[a.name]=name;text[a.clue]=first;text[b.clue]=second??first;}
  }
  return text;
})();
