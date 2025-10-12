// 等级配置
const levelConfig = {
    '1': { name: '一级 (幻想阶段)', color: '#00ff88' },
    '2': { name: '二级 (试探阶段)', color: '#00ddff' },
    '3': { name: '三级 (初步实践)', color: '#0099ff' },
    '4': { name: '四级 (进阶服从)', color: '#7755ff' },
    '5': { name: '五级 (深度调教)', color: '#bb55ff' },
    '6': { name: '六级 (公开羞辱)', color: '#ff55bb' },
    '7': { name: '七级 (极限挑战)', color: '#ff5555' },
    '8': { name: '八级 (终极臣服)', color: '#ff1111' }
};

// 等级描述
const levelDescriptions = {
    '1': '你处于幻想阶段,对这类内容有一定的好奇和兴趣,但仅停留在想象层面,还未付诸实践。',
    '2': '你已经开始试探,向伴侣表达自己的想法,并开始购买一些道具,在小范围内尝试。',
    '3': '你们进入了初步实践阶段,开始真正接受第三方的介入,并有了实质性的互动。',
    '4': '你已经进入进阶服从阶段,开始接受SM调教,包括项圈、跪舔等服从性行为。',
    '5': '你进入深度调教阶段,接受更极端的SM玩法,包括囚龙锁、鞭打、身体羞辱等。',
    '6': '你已经进入公开羞辱阶段,开始在朋友圈或小范围内公开自己的身份和状态。',
    '7': '你已经是极限挑战者,能够接受在公共场合的各种挑战、户外遛狗、多人参与等。',
    '8': '你已经达到终极臣服阶段,接受永久性的标记、契约和完全的所有权转让。'
};

// 项目文本映射
const itemTexts = {
    // 一级 (幻想阶段) - 50个任务
    '1-1': '幻想老婆和别人接吻', '1-2': '幻想老婆被别人抚摸', '1-3': '想象老婆穿性感衣服外出',
    '1-4': '老婆和陌生人暧昧聊天', '1-5': '看到老婆被别人夸赞感到兴奋', '1-6': '幻想老婆被别人占有',
    '1-7': '想象自己被束缚无法动弹', '1-8': '幻想老婆穿情趣内衣给别人看', '1-9': '想象老婆在我面前调情',
    '1-10': '幻想老婆被别人称赞身材', '1-11': '想象自己跪在地上服务', '1-12': '幻想老婆和别人暧昧拥抱',
    '1-13': '想象老婆被人搂着腰', '1-14': '幻想自己被主人训斥', '1-15': '想象老婆穿超短裙不穿内裤',
    '1-16': '幻想老婆被别人牵手', '1-17': '想象自己戴着项圈', '1-18': '幻想老婆和别人深情对视',
    '1-19': '想象老婆坐在别人腿上', '1-20': '幻想自己被绳子捆绑', '1-21': '想象老婆被人搂着肩膀',
    '1-22': '幻想自己穿女性内衣', '1-23': '想象老婆露出诱人乳沟', '1-24': '幻想老婆被人摸大腿',
    '1-25': '想象自己被打屁股', '1-26': '幻想老婆和别人耳语', '1-27': '想象老婆真空穿衬衫',
    '1-28': '幻想自己被蒙眼睛', '1-29': '想象老婆被人亲脖子', '1-30': '幻想老婆穿透视装',
    '1-31': '想象自己被关在笼子里', '1-32': '幻想老婆被人摸胸', '1-33': '想象老婆露出性感美背',
    '1-34': '幻想自己被用皮鞭轻打', '1-35': '想象老婆穿网袜高跟鞋', '1-36': '幻想老婆被人亲手臂',
    '1-37': '想象自己被呼来喝去', '1-38': '幻想老婆穿低胸装露点', '1-39': '想象老婆被人环抱',
    '1-40': '幻想自己被人践踏', '1-41': '想象老婆和别人舌吻', '1-42': '幻想老婆在公共场合被摸',
    '1-43': '想象自己被堵住嘴', '1-44': '幻想老婆穿开裆裤', '1-45': '想象老婆被人抱着亲',
    '1-46': '幻想自己被锁链拴住', '1-47': '想象老婆裸睡被人看到', '1-48': '幻想老婆被人压在墙上',
    '1-49': '想象自己被羞辱下跪', '1-50': '幻想老婆和两个人同时调情', '1-51': '想象老婆被多人围观欣赏',

    // 二级 (试探阶段) - 51个任务
    '2-1': '给老婆买性感衣服', '2-2': '网上分享老婆照片(不露脸)', '2-3': '向老婆坦白自己的幻想',
    '2-4': '鼓励老婆和别人暧昧', '2-5': '接受陌生人网上羞辱', '2-6': '戴上项圈拍照',
    '2-7': '给老婆买情趣内衣', '2-8': '给老婆买遥控跳蛋', '2-9': '让老婆穿透视装在家',
    '2-10': '自己穿女性丝袜在家', '2-11': '给老婆买开裆内裤', '2-12': '鼓励老婆加陌生男性好友',
    '2-13': '让老婆穿低胸装出门', '2-14': '购买SM工具试用', '2-15': '让老婆不穿内衣外出',
    '2-16': '给自己买女仆装', '2-17': '分享老婆泳装照(不露脸)', '2-18': '给老婆买超短裙',
    '2-19': '让老婆和异性单独聊天', '2-20': '给自己买项圈手铐', '2-21': '鼓励老婆打扮性感',
    '2-22': '让老婆穿网袜出门', '2-23': '在群里被陌生人调侃', '2-24': '给老婆买乳贴外出',
    '2-25': '戴着项圈在家服务', '2-26': '让老婆穿吊带睡衣接快递', '2-27': '网上发布寻主贴',
    '2-28': '给老婆买乳环乳夹', '2-29': '让老婆露出若隐若现', '2-30': '购买捆绑绳索',
    '2-31': '让老婆和异性语音聊天', '2-32': '给自己买女性化妆品', '2-33': '分享老婆性感照到群里',
    '2-34': '让老婆穿情趣女仆装', '2-35': '购买眼罩口塞', '2-36': '让老婆深夜外出约见异性',
    '2-37': '戴手铐拍照发给陌生人', '2-38': '给老婆买情趣护士装', '2-39': '让老婆穿着跳蛋出门',
    '2-40': '购买小皮鞭试用', '2-41': '鼓励老婆和异性出去喝酒', '2-42': '给自己买囚龙锁',
    '2-43': '让老婆穿性感兔女郎装', '2-44': '网上和陌生人角色扮演', '2-45': '给老婆买情趣猫女装',
    '2-46': '让老婆穿露背装外出', '2-47': '穿女装拍照自慰', '2-48': '鼓励老婆和异性开房',
    '2-49': '购买肛塞尾巴', '2-50': '网上发布老婆身体局部照', '2-51': '让老婆在阳台穿情趣装',

    // 三级 (初步实践) - 51个任务
    '3-1': '允许老婆带人回家自己外出', '3-2': '要求老婆描述做爱细节', '3-3': '在门外听老婆和别人做爱',
    '3-4': '要求老婆拍摄做爱视频', '3-5': '被绑住在一旁观看', '3-6': '在主人面前跪下',
    '3-7': '老婆和别人接吻我在旁边看', '3-8': '戴上项圈被主人牵着', '3-9': '老婆被别人抚摸我在场',
    '3-10': '被蒙眼听老婆做爱声音', '3-11': '给老婆和别人递安全套', '3-12': '在一旁自慰看老婆做爱',
    '3-13': '被要求四肢着地爬行', '3-14': '老婆被脱光衣服我观看', '3-15': '跪在床边看老婆被操',
    '3-16': '被手铐铐住无法动弹', '3-17': '老婆给别人口交我在场', '3-18': '被要求叫主人和女主人',
    '3-19': '看老婆被别人后入', '3-20': '被口塞堵住嘴观看', '3-21': '老婆被人压在身下我在场',
    '3-22': '戴着囚龙锁看老婆做爱', '3-23': '给他们倒水递毛巾', '3-24': '老婆被舔全身我观看',
    '3-25': '被绑在椅子上观看全程', '3-26': '老婆被扒光检查身体', '3-27': '跪着看老婆骑在别人身上',
    '3-28': '被要求给主人按摩', '3-29': '老婆被吸吮乳房我观看', '3-30': '被锁在笼子里听他们做爱',
    '3-31': '看老婆被摸遍全身', '3-32': '被要求穿女装伺候他们', '3-33': '老婆被别人搂着睡觉',
    '3-34': '被皮鞭抽打轻度调教', '3-35': '看老婆被指奸到高潮', '3-36': '被要求趴在地上当脚凳',
    '3-37': '老婆和别人做爱发出淫叫', '3-38': '戴着肛塞尾巴服务', '3-39': '看老婆被多次插入',
    '3-40': '被要求亲吻主人的脚', '3-41': '老婆被变换各种姿势', '3-42': '被乳夹夹住乳头调教',
    '3-43': '看老婆被内射我在旁边', '3-44': '被要求一直跪着观看', '3-45': '老婆被拍摄做爱全程',
    '3-46': '被蜡烛滴蜡轻度SM', '3-47': '看老婆被抱起来插入', '3-48': '被要求给他们拍照录像',
    '3-49': '老婆被舔到喷水我观看', '3-50': '同时被两个人调教和羞辱', '3-51': '老婆被双人同时进入',

    // 四级 (进阶服从) - 51个任务
    '4-1': '当着你的面和老婆做爱', '4-2': '戴上狗项圈室内爬行', '4-3': '被要求舔主人的鞋',
    '4-4': '老婆穿着遥控跳蛋外出', '4-5': '允许主人打屁股调教', '4-6': '三人一起旅游睡在地上',
    '4-7': '被要求清理老婆的身体', '4-8': '老婆被两个人同时爱抚', '4-9': '被绳子绑成M字形',
    '4-10': '舔主人的脚趾头', '4-11': '老婆被捆绑做爱我观看', '4-12': '被命令在他们面前自慰',
    '4-13': '老婆被滴蜡调教我在场', '4-14': '穿女仆装伺候他们做爱', '4-15': '被鞭子抽打中度惩罚',
    '4-16': '老婆被主人当狗遛', '4-17': '被迫吃掉在地上的食物', '4-18': '看老婆被两个人夹击',
    '4-19': '被要求给主人洗澡', '4-20': '老婆被主人当性奴使用', '4-21': '被主人扇耳光羞辱',
    '4-22': '看老婆被口爆吞精', '4-23': '被拴在门边当门卫', '4-24': '老婆被主人命令各种姿势',
    '4-25': '被踩在脚下被踩踏', '4-26': '看老婆被精液涂满全身', '4-27': '被关在笼子里过夜',
    '4-28': '老婆被拍摄各种羞耻姿势', '4-29': '被塞住嘴穿着女装', '4-30': '看老婆被连续内射多次',
    '4-31': '被命令用嘴帮主人脱裤子', '4-32': '老婆被当众扒光羞辱', '4-33': '身上被写羞辱文字',
    '4-34': '看老婆被颜射满脸精液', '4-35': '被要求给主人口交服务', '4-36': '老婆被肛交我在旁边看',
    '4-37': '被吐口水羞辱践踏', '4-38': '看老婆被双洞齐开', '4-39': '被强制穿上丝袜高跟鞋',
    '4-40': '老婆被主人调教到失禁', '4-41': '被命令舔干净精液', '4-42': '看老婆被多人轮流操',
    '4-43': '被夹住乳头拴链子牵着走', '4-44': '老婆被绳缚成各种姿势', '4-45': '被要求当人肉坐垫',
    '4-46': '看老婆被强制高潮榨干', '4-47': '被主人用震动棒调教', '4-48': '老婆被主人喂食精液',
    '4-49': '被倒吊起来羞辱调教', '4-50': '三人一起参与群P派对', '4-51': '被多人围观调教羞辱',

    // 五级 (深度调教) - 51个任务
    '5-1': '被戴上囚龙锁禁欲', '5-2': '给主人口交服务', '5-3': '舔食老婆身上的精液',
    '5-4': '被用鞭子抽打惩罚', '5-5': '舔他们做爱的结合处', '5-6': '被尿在身上羞辱',
    '5-7': '在身上写满羞辱文字', '5-8': '舔干净老婆下体的精液', '5-9': '被多个主人同时调教',
    '5-10': '老婆被三个人同时玩弄', '5-11': '被强制喝下主人的尿液', '5-12': '看老婆被灌肠羞辱',
    '5-13': '被穿刺乳环永久佩戴', '5-14': '老婆被强制深喉口交', '5-15': '被捆绑吊起来惩罚',
    '5-16': '看老婆被群交多人轮奸', '5-17': '被命令给所有人口交', '5-18': '老婆被拍摄AV作品',
    '5-19': '被强制肛交调教开发', '5-20': '看老婆被精液灌满', '5-21': '被用按摩棒强制高潮',
    '5-22': '老婆被当众做爱表演', '5-23': '被铁链锁住长期囚禁', '5-24': '看老婆被拳交扩张',
    '5-25': '被电击惩罚调教', '5-26': '老婆被强制潮吹失禁', '5-27': '被命令吃掉别人精液',
    '5-28': '看老婆被性虐待调教', '5-29': '被塞巨大肛塞扩张', '5-30': '老婆被灌满所有人精液',
    '5-31': '被强制吞食粪便(幻想)', '5-32': '看老婆被多人中出怀孕', '5-33': '被穿刺下体环永久锁定',
    '5-34': '老婆被绳缚悬空调教', '5-35': '被强制药物催情发情', '5-36': '看老婆被兽交(幻想)',
    '5-37': '被多人同时插入所有孔', '5-38': '老婆被拍卖给出价最高者', '5-39': '被烙印烫上主人标记',
    '5-40': '看老婆被群P到昏迷', '5-41': '被强制做变性手术', '5-42': '老婆被训练成性玩具',
    '5-43': '被永久禁锢失去自由', '5-44': '看老婆被制作成人偶', '5-45': '被多人连续使用不停歇',
    '5-46': '老婆被贩卖到红灯区', '5-47': '被改造成完美性奴', '5-48': '看老婆被多种方式凌辱',
    '5-49': '被强制参加地下性派对', '5-50': '和老婆一起被多人调教', '5-51': '老婆被训练成完美母狗',

    // 六级 (公开羞辱) - 51个任务
    '6-1': '被牵着室内遛狗', '6-2': '当着朋友面被羞辱', '6-3': '绿帽者从一人变多人',
    '6-4': '负责给他们录像', '6-5': '老婆被多人轮流', '6-6': '被塞上肛塞调教',
    '6-7': '在亲友聚会被公开身份', '6-8': '老婆被五人以上群交', '6-9': '被牵着在小区散步',
    '6-10': '参加换妻俱乐部聚会', '6-11': '老婆被公开拍卖一晚', '6-12': '在咖啡厅被主人羞辱',
    '6-13': '老婆被陌生人随意使用', '6-14': '穿女装在社交场合出现', '6-15': '老婆被直播做爱给观众看',
    '6-16': '在餐厅桌下给主人口交', '6-17': '老婆在车上被多人轮流', '6-18': '被当众扒光羞辱展示',
    '6-19': '老婆在KTV被陌生人操', '6-20': '在健身房被羞辱调教', '6-21': '老婆在酒店走廊被使用',
    '6-22': '被在商场试衣间调教', '6-23': '老婆参加群P派对被轮', '6-24': '在同学聚会被公开调教',
    '6-25': '老婆在浴室被多人使用', '6-26': '被拍成视频上传网站', '6-27': '老婆在泳池被人玩弄',
    '6-28': '在公司年会被公开身份', '6-29': '老婆在按摩店被技师操', '6-30': '被邻居发现奴隶身份',
    '6-31': '老婆在健身房更衣室被操', '6-32': '在电影院被主人调教', '6-33': '老婆在酒吧被陌生人带走',
    '6-34': '被在公园角落羞辱调教', '6-35': '老婆在办公室被上司操', '6-36': '参加地下性爱俱乐部',
    '6-37': '老婆在夜店被多人轮奸', '6-38': '在亲戚家被公开羞辱', '6-39': '老婆在停车场被陌生人操',
    '6-40': '被在医院被医生羞辱', '6-41': '老婆在宾馆走廊被围观', '6-42': '在游泳馆被教练调教',
    '6-43': '老婆在桑拿房被群P', '6-44': '被在超市卫生间羞辱', '6-45': '老婆在酒店大堂被展示',
    '6-46': '参加变态性爱马拉松', '6-47': '老婆被租给陌生人使用', '6-48': '在聚会被当众拍卖',
    '6-49': '老婆在温泉被多人玩弄', '6-50': '全家人都知道奴隶身份', '6-51': '老婆在派对被所有人使用',

    // 七级 (极限挑战) - 51个任务
    '7-1': '让老婆扮演妓女接客', '7-2': '被牵到户外遛狗', '7-3': '参加多人换妻聚会',
    '7-4': '在公共场所被羞辱', '7-5': '老婆被陌生人随意使用', '7-6': '被强制女性化装扮',
    '7-7': '老婆在公园被多人轮流', '7-8': '被在大街上公开调教', '7-9': '老婆在海边被陌生人群P',
    '7-10': '在广场被当众羞辱展示', '7-11': '老婆被送到红灯区卖淫', '7-12': '被牵着在闹市区行走',
    '7-13': '老婆在天桥下被围观做爱', '7-14': '参加户外裸体派对', '7-15': '老婆在景区被游客使用',
    '7-16': '被在地铁上公开羞辱', '7-17': '老婆在公厕被多人轮奸', '7-18': '在商业街被当众调教',
    '7-19': '老婆在夜市被陌生人操', '7-20': '被脱光在公园展示', '7-21': '老婆在野外被路人群交',
    '7-22': '在公交车上被公开使用', '7-23': '老婆在山上被登山者轮流', '7-24': '被在步行街当众展览',
    '7-25': '老婆在公园长椅被操', '7-26': '参加公开性爱表演秀', '7-27': '老婆在露天广场被群P',
    '7-28': '被在楼梯间当众调教', '7-29': '老婆在河边被钓鱼人轮', '7-30': '在音乐节被公开羞辱',
    '7-31': '老婆在停车场被司机们操', '7-32': '被在游乐园公开展示', '7-33': '老婆在森林被驴友群交',
    '7-34': '在夜店舞池被公开使用', '7-35': '老婆在天台被邻居们轮', '7-36': '参加百人性爱狂欢派对',
    '7-37': '老婆在海滩被游客群P', '7-38': '被在酒吧舞台公开调教', '7-39': '老婆在草地被野餐者轮奸',
    '7-40': '在车展被观众当众羞辱', '7-41': '老婆在景点被导游带人操', '7-42': '被在街头直播性爱',
    '7-43': '老婆在公园凉亭被群交', '7-44': '参加全裸马拉松活动', '7-45': '老婆在露天电影院被操',
    '7-46': '被在旅游景点当众展示', '7-47': '老婆在图书馆被读者轮流', '7-48': '在体育场被观众群P',
    '7-49': '老婆在博物馆被参观者操', '7-50': '被制作成公开AV作品发售', '7-51': '老婆在广场被百人轮流',

    // 八级 (终极臣服) - 51个任务
    '8-1': '接受老婆被内射怀孕', '8-2': '永久性签订奴隶契约', '8-3': '被烙印或纹身标记',
    '8-4': '长期锁住失去性能力', '8-5': '完全放弃老婆所有权', '8-6': '接受被直播或录像出售',
    '8-7': '老婆被永久转让给主人', '8-8': '被阉割失去男性功能', '8-9': '和老婆一起被贩卖',
    '8-10': '接受老婆为别人生孩子', '8-11': '被永久囚禁失去自由', '8-12': '老婆成为职业性工作者',
    '8-13': '被改造成完全女性化', '8-14': '老婆被拍卖给最高价者', '8-15': '接受永久穿刺和改造',
    '8-16': '和老婆离婚她嫁给主人', '8-17': '被永久植入控制装置', '8-18': '老婆被训练成高级性奴',
    '8-19': '签署财产全部转让协议', '8-20': '老婆被送往国外做性奴', '8-21': '被永久锁定在贞操带中',
    '8-22': '老婆被制作成性爱机器', '8-23': '接受终身奴隶身份认证', '8-24': '老婆成为公共性资源',
    '8-25': '被强制做变性手术', '8-26': '老婆被永久纹身标记所有权', '8-27': '成为主人的终身仆人',
    '8-28': '老婆被培训成妓院老板娘', '8-29': '被植入永久跟踪定位器', '8-30': '老婆成为性爱主题乐园展品',
    '8-31': '接受大脑植入控制芯片', '8-32': '老婆被永久改造成性玩偶', '8-33': '被终身关押在地下室',
    '8-34': '老婆被克隆复制贩卖', '8-35': '失去所有人权和尊严', '8-36': '老婆被制成标本永久展览',
    '8-37': '被洗脑失去自我意识', '8-38': '老婆被永久监禁性爱庄园', '8-39': '接受身体完全改造手术',
    '8-40': '老婆被永久封印在器具中', '8-41': '成为主人家族世代奴隶', '8-42': '老婆被训练成生育机器',
    '8-43': '被永久剥夺说话能力', '8-44': '老婆被永久固定成雕像', '8-45': '接受完全人格消除',
    '8-46': '老婆被永久封存在博物馆', '8-47': '被改造成无性别生物', '8-48': '老婆被永久虚拟化数字化',
    '8-49': '接受灵魂和身体分离', '8-50': '彻底放弃一切成为物品', '8-51': '接受永久性身份转换'
};

// DOM元素
const submitBtn = document.getElementById('submitBtn');
const resetBtn = document.getElementById('resetBtn');
const downloadImgBtn = document.getElementById('downloadImg');
const copyResultBtn = document.getElementById('copyResult');
const downloadTxtBtn = document.getElementById('downloadTxt');
const resultContainer = document.getElementById('resultContainer');
const resultContent = document.getElementById('resultContent');
const selectedCount = document.getElementById('selectedCount');

// 导航栏切换
document.querySelectorAll('.level-nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        
        // 如果结果正在显示，不允许切换
        if (resultContainer.style.display === 'block') {
            return;
        }
        
        // 移除所有active（导航栏）
        document.querySelectorAll('.level-nav-item').forEach(i => i.classList.remove('active'));
        
        // 添加当前active（导航栏）
        item.classList.add('active');
        
        // 获取等级
        const level = item.getAttribute('data-level');
        
        // 隐藏所有test-section
        document.querySelectorAll('.test-section').forEach(section => {
            section.classList.remove('active');
        });
        
        // 显示对应的test-section
        const section = document.getElementById(`level-${level}`);
        if (section) {
            section.classList.add('active');
            section.style.display = 'block';
            // 滚动到顶部 - 使用新的滚动容器
            const scrollContainer = document.querySelector('.scrollable-content');
            if (scrollContainer) {
                scrollContainer.scrollTop = 0;
            }
        }
    });
});

// 初始化：默认显示第一个等级
window.addEventListener('DOMContentLoaded', () => {
    const firstSection = document.getElementById('level-1');
    if (firstSection) {
        firstSection.classList.add('active');
    }
});

// 更新计数
function updateCounts() {
    const allChecked = document.querySelectorAll('input[name="test"]:checked');
    
    // 更新总计数
    selectedCount.textContent = allChecked.length;
    
    // 更新每个等级的计数
    for (let level = 1; level <= 8; level++) {
        const levelChecked = document.querySelectorAll(`input[name="test"][value^="${level}-"]:checked`);
        const countElement = document.querySelector(`[data-level-count="${level}"]`);
        if (countElement) {
            countElement.textContent = levelChecked.length;
        }
    }
}

// 监听所有checkbox变化
document.querySelectorAll('input[name="test"]').forEach(checkbox => {
    checkbox.addEventListener('change', updateCounts);
});

// 提交测试
submitBtn.addEventListener('click', () => {
    const checkedItems = document.querySelectorAll('input[name="test"]:checked');
    
    if (checkedItems.length === 0) {
        alert('请至少选择一个项目！');
        return;
    }

    // 收集结果
    const results = {};
    checkedItems.forEach(item => {
        const value = item.value;
        const level = value.split('-')[0];
        
        if (!results[level]) {
            results[level] = [];
        }
        results[level].push(value);
    });

    // 显示结果
    displayResults(results, checkedItems.length);
    
    // 滚动到顶部 - 使用新的滚动容器
    const scrollContainer = document.querySelector('.scrollable-content');
    if (scrollContainer) {
        // 立即滚动到顶部
        scrollContainer.scrollTop = 0;
    }
});

// 显示结果
function displayResults(results, totalCount) {
    let html = '<div class="summary">';
    html += '<h3>📊 测试总结</h3>';
    html += `<p><strong>总共选择:</strong> ${totalCount} 个项目</p>`;
    
    // 计算最高等级
    const maxLevel = Math.max(...Object.keys(results).map(Number));
    const maxLevelName = levelConfig[maxLevel].name;
    
    html += `<p><strong>最高等级:</strong> <span style="color: ${levelConfig[maxLevel].color}">${maxLevelName}</span></p>`;
    html += `<p><strong>等级描述:</strong> ${levelDescriptions[maxLevel]}</p>`;
    html += '</div>';

    // 按等级显示详细结果
    const sortedLevels = Object.keys(results).sort((a, b) => Number(a) - Number(b));
    
    sortedLevels.forEach(level => {
        const items = results[level];
        const config = levelConfig[level];
        
        html += `<div class="level-result">`;
        html += `<h3 style="color: ${config.color}">${config.name}</h3>`;
        html += `<p>选择了 ${items.length} 个项目:</p>`;
        html += '<ul>';
        
        items.forEach(itemValue => {
            html += `<li>${itemTexts[itemValue]}</li>`;
        });
        
        html += '</ul>';
        html += '</div>';
    });

    // 添加建议
    html += '<div class="summary">';
    html += '<h3>💡 温馨提示</h3>';
    html += '<p>此测试仅供娱乐参考,请勿过度沉迷。保持理性思考,尊重自己和他人。</p>';
    html += '<p>如需交流,可加入 QQ: 1763561812 或群号: 539879854</p>';
    html += '</div>';

    resultContent.innerHTML = html;
    resultContainer.style.display = 'block';
    
    // 隐藏所有测试区块和固定的提交按钮区域
    document.querySelectorAll('.test-section').forEach(section => {
        section.style.display = 'none';
        section.classList.remove('active');
    });
    
    // 隐藏提交按钮区域
    const fixedActionArea = document.querySelector('.fixed-action-area');
    if (fixedActionArea) {
        fixedActionArea.style.display = 'none';
    }
}

// 下载截图
downloadImgBtn.addEventListener('click', async () => {
    try {
        // 显示加载提示
        const originalText = downloadImgBtn.innerHTML;
        downloadImgBtn.innerHTML = '<span>⏳ 生成中...</span>';
        downloadImgBtn.disabled = true;

        // 获取结果卡片元素
        const resultCard = document.querySelector('.result-card');
        
        if (!resultCard) {
            alert('没有可截图的内容！');
            downloadImgBtn.innerHTML = originalText;
            downloadImgBtn.disabled = false;
            return;
        }

        // 使用html2canvas生成截图
        const canvas = await html2canvas(resultCard, {
            backgroundColor: '#0a0a1e',
            scale: 2,
            logging: false,
            useCORS: true,
            windowWidth: resultCard.scrollWidth,
            windowHeight: resultCard.scrollHeight,
            onclone: (clonedDoc) => {
                // 确保克隆的文档样式正确
                const clonedCard = clonedDoc.querySelector('.result-card');
                if (clonedCard) {
                    clonedCard.style.margin = '0';
                    clonedCard.style.maxWidth = 'none';
                }
            }
        });

        // 转换为图片并下载
        canvas.toBlob((blob) => {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `绿帽自测结果_${new Date().getTime()}.png`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            // 恢复按钮
            downloadImgBtn.innerHTML = originalText;
            downloadImgBtn.disabled = false;
        });
    } catch (error) {
        console.error('生成截图失败:', error);
        alert('❌ 生成截图失败,请重试或使用其他方式保存结果！');
        downloadImgBtn.innerHTML = '<span>📷 下载截图</span>';
        downloadImgBtn.disabled = false;
    }
});

// 复制结果
copyResultBtn.addEventListener('click', () => {
    const text = generateResultText();
    
    // 使用Clipboard API
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            alert('✅ 结果已复制到剪贴板！');
        }).catch(err => {
            console.error('复制失败:', err);
            fallbackCopyText(text);
        });
    } else {
        fallbackCopyText(text);
    }
});

// 备用复制方法
function fallbackCopyText(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    
    try {
        document.execCommand('copy');
        alert('✅ 结果已复制到剪贴板！');
    } catch (err) {
        console.error('复制失败:', err);
        alert('❌ 复制失败,请手动复制结果');
    }
    
    document.body.removeChild(textArea);
}

// 生成结果文本
function generateResultText() {
    const checkedItems = document.querySelectorAll('input[name="test"]:checked');
    
    if (checkedItems.length === 0) {
        return '没有选择任何项目';
    }

    let text = '=================================\n';
    text += '      绿帽自测系统 - 测试结果\n';
    text += '=================================\n\n';
    text += `测试时间: ${new Date().toLocaleString('zh-CN')}\n`;
    text += `总共选择: ${checkedItems.length} 个项目\n\n`;

    // 按等级分组
    const results = {};
    checkedItems.forEach(item => {
        const value = item.value;
        const level = value.split('-')[0];
        
        if (!results[level]) {
            results[level] = [];
        }
        results[level].push(value);
    });

    // 最高等级
    const maxLevel = Math.max(...Object.keys(results).map(Number));
    const maxLevelName = levelConfig[maxLevel].name;
    text += `最高等级: ${maxLevelName}\n`;
    text += `等级描述: ${levelDescriptions[maxLevel]}\n\n`;

    // 详细结果
    text += '=================================\n';
    text += '         详细测试结果\n';
    text += '=================================\n\n';

    const sortedLevels = Object.keys(results).sort((a, b) => Number(a) - Number(b));
    sortedLevels.forEach(level => {
        const items = results[level];
        const config = levelConfig[level];
        
        text += `【${config.name}】\n`;
        text += `选择了 ${items.length} 个项目:\n`;
        
        items.forEach((itemValue, index) => {
            text += `  ${index + 1}. ${itemTexts[itemValue]}\n`;
        });
        
        text += '\n';
    });

    text += '=================================\n';
    text += '          温馨提示\n';
    text += '=================================\n';
    text += '此测试仅供娱乐参考,请勿过度沉迷。\n';
    text += '保持理性思考,尊重自己和他人。\n\n';
    text += 'QQ: 1763561812\n';
    text += '群号: 539879854\n';

    return text;
}

// 下载文本
downloadTxtBtn.addEventListener('click', () => {
    const text = generateResultText();
    
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `绿帽自测结果_${new Date().getTime()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});

// 重置测试
resetBtn.addEventListener('click', () => {
    // 取消所有选中
    const checkedItems = document.querySelectorAll('input[name="test"]:checked');
    checkedItems.forEach(item => {
        item.checked = false;
    });

    // 隐藏结果
    resultContainer.style.display = 'none';

    // 显示提交按钮区域
    const fixedActionArea = document.querySelector('.fixed-action-area');
    if (fixedActionArea) {
        fixedActionArea.style.display = 'flex';
    }

    // 更新计数
    updateCounts();

    // 切换到第一个等级
    document.querySelectorAll('.test-section').forEach(section => {
        section.classList.remove('active');
    });
    const firstSection = document.querySelector('#level-1');
    if (firstSection) {
        firstSection.classList.add('active');
        firstSection.style.display = 'block';
    }
    
    // 导航栏切换到第一个
    document.querySelectorAll('.level-nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector('.level-nav-item[data-level="1"]').classList.add('active');

    // 滚动到顶部
    const scrollContainer = document.querySelector('.scrollable-content');
    if (scrollContainer) {
        scrollContainer.scrollTop = 0;
    }
});

// 初始化计数
updateCounts();

// 页面加载完成
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});
