// Content recovered from the current dist/portfolio.js.
// Existing local video files are retained as separate motion studies.
// Project colors are editable interface accents, not claims about delivered brand guidelines.

import {wildCase} from './wild-case-content.mjs';
import {treasureOfficerCase} from './treasure-officer-content.mjs';
import {coinHuntCase} from './coin-hunt-content.mjs';
import {gemringCase} from './gemring-case-content.mjs';
import {filledProjectSlots,projectAdditions} from './project-additions.mjs';
import {projectCovers} from './project-covers.mjs';

export {filledProjectSlots};

export const profile = {
  name: '申凯',
  english: 'KAI SHEN',
  logo: 'shenkai3246',
  city: '中国 · 成都',
  phone: '15680038632',
  email: 'kshen7924@gmail.com',
  intro: '我是申凯，一名视觉设计师。从平面与品牌设计出发，持续探索视觉语言在数字内容和线下场景中的表达。',
  bio: [
    '拥有六年以上视觉与品牌设计经验，现任 JAGAT 果汁视觉主设计师，负责产品营销与线上线下活动的视觉创意及项目落地。',
    '具备从需求分析、创意策划、视觉设计到制作执行、交付验收的全流程项目经验。熟悉品牌建设、市场营销与产品运营，能够结合业务目标、用户需求及传播场景制定设计方案。'
  ],
  philosophy: [
    '我始终认为，设计的价值在于解决问题。',
    '好的创意需要兼顾审美、商业目标与执行条件。我习惯从项目的实际需求出发，在创意表达、制作成本与交付效率之间找到平衡，让设计经得起从屏幕到真实场景的检验。',
    '我也关注品牌在不同尺度与媒介中的一致性。从一整面展墙到一枚小小的徽章，都应该拥有清晰而独特的品牌辨识度。'
  ],
  expertise: [
    ['品牌与视觉','Brand & Visual','品牌策略、视觉识别系统、商业广告、产品包装与数字媒体设计，具备从创意概念到完整视觉体系的构建能力。'],
    ['营销与运营','Marketing & Operations','理解品牌传播、用户运营及不同渠道的内容需求，能够围绕产品定位与营销目标开展创意策划及视觉执行。'],
    ['制作与交付','Production & Delivery','熟悉各类广告物料的材质特性、印刷工艺、加工方式及供应渠道，具备供应商对接、打样跟进、成本控制、现场执行与交付验收经验。'],
    ['项目与协作','Project Management','具备跨团队沟通与资源协调能力，能够识别项目风险，针对预算、工期及执行过程中的实际问题提出切实可行的解决方案。']
  ],
  tools: [
    ['创意研究','ChatGPT / Google AI Studio'],
    ['图像生成','Midjourney / GPT Image / 即梦'],
    ['动态影像','可灵 AI / 即梦'],
    ['创意编程','Codex / Three.js / WebGL']
  ],
  ai: [
    '持续研究生成式 AI 与设计工作流的融合，将其应用于创意推演、商业视觉、角色开发、动态影像及数字交互，提升创作效率与视觉表现的可控性。',
    '在实际创作中，注重不同模型之间的能力互补，通过参考图控制、提示词设计、角色一致性管理与多轮迭代，构建适用于不同创作场景的 AI 工作流。',
    '随着技术不断改变创作方式，我更加重视审美判断、创意构思与艺术指导能力。工具可以拓展想象力的边界，而如何选择、取舍与表达，依然是设计师最重要的能力。'
  ],
  personal: [
    '工作之外，我始终保持着对不同创作领域的好奇。',
    '从原创 IP「WILD IMPACT 小野」到 AI 短片、三维交互与独立游戏开发，我不断尝试将不同领域的知识与经验带回视觉创作，持续探索设计、技术与叙事之间的可能性。'
  ],
  skills: ['品牌识别', '海报视觉', '活动创意', 'IP 探索'],
  process: ['理解背景', '形成方向', '视觉探索', '场景落地']
};

const baseProjects = [
  {
    id: 'lord',
    title: 'LORD',
    subtitle: '海洋与航行意象下的品牌识别',
    category: 'brand',
    label: 'BRAND IDENTITY',
    cover: '/assets/lord-07.webp',
    alternate: '/assets/lord-09.webp',
    color: '#2445FF',
    description: '围绕海洋与航行意象，探索品牌标志、字标及场景应用。通过帆船、装备与网页中的呈现，建立统一的视觉识别。',
    tags: ['标志设计', '视觉规范', '应用效果稿'],
    images: [
      {src: '/assets/lord-07.webp', alt: 'LORD · 方案一帆船应用效果稿'},
      {src: '/assets/lord-02.webp', alt: 'LORD · 方案一图形标志'},
      {src: '/assets/lord-03.webp', alt: 'LORD · 方案一图形构成'},
      {src: '/assets/lord-06.webp', alt: 'LORD · 方案一标志组合'},
      {src: '/assets/lord-09.webp', alt: 'LORD · 方案一装备应用效果稿'},
      {src: '/assets/lord-10.webp', alt: 'LORD · 方案一网页应用效果稿'},
      {src: '/assets/lord-15.webp', alt: 'LORD · 方案二帆船应用效果稿'}
    ],
    sections: [
      {title: '设计出发点', text: '围绕海洋与航行意象，探索品牌标志与字标的表达。'},
      {title: '视觉识别', text: '将图形标志、字标与组合规则整理为统一的视觉语言。'},
      {title: '场景应用', text: '通过帆船、装备与网页中的设计效果稿展示应用方向。'}
    ],
    note: '展示内容为品牌设计方案及应用效果稿；方案一与方案二应分别标明。'
  },
  {
    id: 'gemring',
    title: 'GEMRING',
    subtitle: '智能戒指 · 品牌、包装与电商视觉',
    category: 'brand',
    label: 'BRAND & E-COMMERCE',
    cover: gemringCase.hero.src,
    alternate: '/assets/gem-guideline-03.webp',
    color: '#ded5c8',
    description: '智能戒指的视觉设计，从品牌识别延伸至包装、电商与独立站。',
    tags: ['品牌识别', '包装设计', '电商视觉', '独立站'],
    images: [
      {src: '/assets/gem-logo-01.webp', alt: 'GEMRING · 完整标志组合'},
      {src: '/assets/gem-guideline-02.webp', alt: 'GEMRING · 标志组合与比例'},
      {src: '/assets/gem-guideline-03.webp', alt: 'GEMRING · 深浅背景应用'},
      {src: '/assets/gem-guideline-04.webp', alt: 'GEMRING · 图形与字标应用'},
      {src: '/assets/gem-guideline-05.webp', alt: 'GEMRING · 中文字体规范'},
      {src: '/assets/gem-guideline-06.webp', alt: 'GEMRING · 英文字体规范'}
    ],
    sections: [
      {title: '识别系统', text: '从图形标志与字标出发，整理品牌的组合规则。'},
      {title: '应用与字体', text: '以黑白应用与中英文字体规范，保持不同介质中的识别一致性。'}
    ],
    gemringCase
  },
  {
    id: 'jagat',
    title: 'JAGAT / JAGA IP',
    subtitle: '从角色识别到情景延展',
    category: 'brand',
    label: 'CHARACTER & IDENTITY',
    cover: '/assets/jagat-01.webp',
    alternate: '/assets/jagat-02.webp',
    color: '#FF4C33',
    description: '以鲜明配色与表情建立角色识别，通过多视角、动作与情景延展，让品牌角色在不同内容中保持一致。',
    tags: ['IP 设计', '角色规范', '情景延展'],
    images: [
      {src: '/assets/jagat-01.webp', alt: 'JAGAT / JAGA IP · 角色多视角与比例'},
      {src: '/assets/jagat-02.webp', alt: 'JAGAT / JAGA IP · 角色表情与动作'},
      {src: '/assets/jagat-03.webp', alt: 'JAGAT / JAGA IP · 角色情景延展'}
    ],
    sections: [
      {title: '角色识别', text: '以鲜明配色与角色表情建立识别。'},
      {title: '规范与延展', text: '通过多视角、动作与情景延展，使角色在不同内容中保持一致。'}
    ],
    note: '当前展示为 IP 规范选页；项目背景、个人分工与应用成果仍待补充。'
  },
  {
    id: 'footprint-stickers',
    role: '作为主设计师，确定贴纸风格和活动视觉方向，与团队共同完善画面并负责落地。',
    title: '足迹冰箱贴纸活动',
    subtitle: '可试玩 · 收集城市贴纸，拼出一张足迹卡',
    category: 'campaign',
    label: 'CAMPAIGN / FOOTPRINTS',
    cover: '/assets/footprint-stickers/hero-original.webp',
    color: '#b4a0eb'
  },
  {
    id: 'jagat-recap',
    role: '担任两届年度报告的主设计师，确定整体视觉方向，与团队共同完善报告画面和分享卡，并负责落地。',
    title: 'JAGAT 年度报告',
    subtitle: '2024–2025 · 年度运营活动与社媒传播',
    category: 'campaign',
    label: 'CAMPAIGN / JAGAT',
    cover: '/assets/jagat-recap/cover.webp',
    alternate: '/assets/jagat-recap/alternate.webp',
    color: '#201332'
  },
  {
    id: 'miaole',
    role: '独立完成标志与视觉识别、产品包装、电商页面及宣传物料设计。',
    title: '喵叻沐浴露',
    subtitle: '把猫咪靠近的瞬间画成一个品牌',
    category: 'brand',
    label: 'BRAND IDENTITY',
    cover: '/assets/miaole-case/social-01.webp',
    alternate: '/assets/miaole-case/product-original.webp',
    color: '#FEFDF9',
    description: '喵叻是一款添加猫薄荷成分的人用沐浴露。瓶身上的线描小故事，来自洗完澡后猫咪凑近闻一闻的瞬间。',
    tags: ['标志设计', '整体 VI 方向', '包装设计', '电商与宣传视觉']
  },
  {
    id: 'treasure',
    title: '全球寻宝活动',
    subtitle: 'COIN HUNT GO! · 城市运营、代币设计与品牌联名',
    category: 'campaign',
    label: 'CAMPAIGN / JAGAT',
    cover: '/assets/poster-16.webp',
    alternate: '/assets/poster-17.webp',
    color: '#FF4C33',
    description: '围绕寻宝这一核心体验，将活动信息转化为鲜明的视觉语言。以主视觉为起点，延展城市活动、传播海报与不同场景的设计。',
    tags: ['活动主视觉', '全球寻宝', '视觉延展'],
    images: [
      {src: '/assets/poster-16.webp', alt: '全球寻宝活动 · 成都寻宝海报'},
      {src: '/assets/poster-17.webp', alt: '全球寻宝活动 · 卷轴寻宝海报'},
      {src: '/assets/poster-03.webp', alt: '全球寻宝活动 · COIN HUNT 海报'},
      {src: '/assets/poster-11.webp', alt: '全球寻宝活动 · 咬住财富活动视觉'}
    ],
    sections: [
      {title: '核心体验', text: '围绕寻宝体验，将活动信息组织为鲜明的主视觉。'},
      {title: '视觉延展', text: '从主视觉延展至城市活动、传播海报与不同场景。'},
      {title: '动效选录', text: '现有卷轴寻宝动效作为活动视觉素材的一部分展示。'}
    ],
    video: '/assets/video-treasure.mp4',
    coinHuntCase,
    note: '完整项目过程、分工和成果数据将在素材整理后补充。'
  },
  {
    id: 'jakarta',
    title: 'JAKARTA / 印尼专场',
    subtitle: '城市主题活动视觉',
    category: 'campaign',
    label: 'CAMPAIGN / JAGAT',
    cover: '/assets/poster-10.webp',
    alternate: '/assets/poster-07.webp',
    color: '#2445FF',
    description: '为线下活动建立鲜明的视觉入口，将城市识别、场景元素与活动信息组织在同一画面中。',
    tags: ['活动海报', '城市主题', '线下传播'],
    images: [
      {src: '/assets/poster-10.webp', alt: 'JAKARTA / 印尼专场 · 活动海报'},
      {src: '/assets/poster-07.webp', alt: 'JAGAT 商店 · 现有相关活动视觉选录'}
    ],
    sections: [
      {title: '视觉入口', text: '以城市识别与场景元素组织线下活动信息。'},
      {title: '现有选录', text: '保留印尼专场与 JAGAT 商店相关视觉；更多现场与应用素材待补充。'}
    ],
    note: '更多现场与应用素材待补充；关联素材的具体项目背景与个人分工待确认。'
  },
  {
    id: 'wild',
    role: '负责小野的角色设定、形象设计、动作规范及场景延展。',
    title: 'WILD IMPACT',
    subtitle: '小野 · 角色规范与 IP 延展',
    category: 'ip',
    label: 'PERSONAL IP',
    cover: '/assets/wild-master-cutout-v1.png',
    alternate: '/assets/wild-seated.png',
    color: '#2d2926',
    description: '小野的弯月斧和尖毛束构成远距离识别，异瞳、绒毛与红结保留亲近感。案例展示角色标准及跨场景、贴纸、潮玩和传播物料的应用。',
    tags: ['个人 IP', '角色规范', '潮玩与传播'],
    wildCase
  },
  {
    id: 'treasure-officer',
    role: '作为主设计师，确定寻宝官的造型风格和应用方向，与团队共同完善角色画面并负责落地。',
    title: '寻宝官',
    subtitle: 'JAGAT 寻宝角色 · 形象规范与应用',
    category: 'ip',
    label: 'CHARACTER IP / JAGAT',
    cover: '/assets/treasure-officer-case/cover-portrait.webp',
    previewCover: '/assets/treasure-officer-case/cover-portrait.webp',
    color: '#dbe8fb',
    description: '用帽徽、红发与金币建立寻宝官的视觉识别，以动作、场景、贴纸、潮玩和物料延续角色在寻宝活动中的表达。',
    tags: ['角色 IP', '形象规范', '活动延展'],
    treasureOfficerCase
  }
];

const additionsById = new Map(projectAdditions.map(project => [project.id, project]));
export const projects = [
  ...baseProjects.map(project => ({...project, ...additionsById.get(project.id)})),
  ...projectAdditions.filter(project => !baseProjects.some(base => base.id === project.id))
].map(project => ({...project, ...projectCovers[project.id]}));

const posterEntries = [
  // 海报墙与大图共用此顺序。新批次放在最前，同批保持原顺序，保留原 ID 和链接。
  // 2026-12-17 下午第二批
  ['poster-73', '身份都是自己给的', '出门在外，身份都是自己给的', 'creative', 540, 960],
  ['poster-74', '以身入局，玩的就是心跳', '当代青年发疯生存法则', 'creative', 600, 800],
  ['poster-75', '快乐人类001号', '精神解压限定款', 'creative', 600, 800],
  ['poster-76', '今天脑子不在家', '精神出逃 · 当代青年离线声明', 'creative', 600, 800],
  ['poster-77', '只要我不急，急的就是世界', '打工人日常生存切片', 'creative', 600, 800],
  ['poster-78', 'PLANTOPIA', '植托邦 · 生物重力位移', '3d', 600, 800],
  ['poster-79', 'RESONANCE', '虹彩共振与流体声波实验展', '3d', 600, 800],
  ['poster-80', 'HYBRID NATURE', '植物与机械混合体 · 多巴胺神经共生试验', '3d', 600, 800],

  // 2026-12-17 下午第一批
  ['poster-58', '拟态共振', 'HYPER-RESONANCE', 'creative', 600, 800],
  ['poster-59', '記憶の変容', 'METAMORPHOSIS OF MEMORY', '3d', 600, 800],
  ['poster-60', '重力の静黙', 'THE WEIGHT OF SILENCE', '3d', 600, 800],
  ['poster-61', '風の呼吸', 'THE BREATH OF WIND', 'illustration', 600, 800],
  ['poster-62', '森の記憶', 'THE FOREST HAS A HEARTBEAT', 'illustration', 600, 800],
  ['poster-63', '空想飛行', 'THE ARCHITECTURE OF FLIGHT', 'illustration', 600, 800],
  ['poster-64', '寂静生光', 'SILENT NIGHT · 12.24', 'creative', 600, 800],
  ['poster-65', 'THE TORN NIGHT', '世界在半梦半醒间，偷偷留了一盏灯。', 'creative', 600, 800],
  ['poster-66', '只要灯火亮起', 'JAGAT 果汁 · 0m 已到达', 'operations', 600, 800],
  ['poster-67', '平安夜的每一步', 'JAGAT 果汁 · 平安夜特辑', 'operations', 600, 800],
  ['poster-68', '圣诞在身边', 'JAGAT 果汁 · 圣诞特辑', 'operations', 600, 800],
  ['poster-69', '30天的足迹', 'JAGAT 果汁 · 时光足迹', 'operations', 600, 800],
  ['poster-70', '连点“想你”', 'JAGAT 果汁 · 屏幕心跳互动', 'operations', 600, 800],
  ['poster-71', '把你抓到身边', 'JAGAT 果汁 · 实时定位', 'operations', 600, 800],
  ['poster-72', '100% · 爱不关机', 'JAGAT 果汁 · 实时电量共享', 'operations', 600, 800],

  // 2026-12-16 下午
  ['poster-45', '东方未映 · 莫啼', '东方未映 · 动画电影先导海报', 'creative', 600, 800],
  ['poster-46', '东方未映 · 门外神', '东方未映 · 动画电影先导海报', 'creative', 600, 800],
  ['poster-47', '东方未映 · 散戏', '东方未映 · 动画电影先导海报', 'creative', 600, 800],
  ['poster-48', '东方未映 · 一两春', '东方未映 · 动画电影先导海报', 'creative', 600, 800],
  ['poster-49', '东方未映 · 应声', '东方未映 · 动画电影先导海报', 'creative', 600, 800],
  ['poster-50', '人间奇谭 · 惊蛰', '人间奇谭 · 动画电影先导海报', 'creative', 600, 800],
  ['poster-51', '人间奇谭 · 养家', '人间奇谭 · 动画电影先导海报', 'creative', 600, 800],
  ['poster-52', '人间奇谭 · 入戏', '人间奇谭 · 动画电影先导海报', 'creative', 600, 800],
  ['poster-53', '人间奇谭 · 借光', '人间奇谭 · 动画电影先导海报', 'creative', 600, 800],
  ['poster-54', '人间奇谭 · 吞日', '人间奇谭 · 动画电影先导海报', 'creative', 600, 800],
  ['poster-55', '把附近，变成见面', 'JAGAT 果汁 · 地图社交', 'operations', 720, 1102],
  ['poster-56', '把好友，拽出家门', 'JAGAT 果汁 · 地图社交', 'operations', 720, 1102],
  ['poster-57', '把城市，玩成乐园', 'JAGAT 果汁 · 地图社交', 'operations', 720, 1102],

  // 2026-12-16 上午
  ['poster-33', '局部有雨', '降雨半径 30 cm', 'creative', 540, 960],
  ['poster-34', 'FULL TILT', 'ALL IN. NO COASTING.', 'creative', 540, 960],
  ['poster-35', 'CENDRE', 'What fire leaves behind.', 'creative', 540, 960],
  ['poster-36', 'I’M FINE.', 'SMILE RETENTION 100%', 'creative', 540, 960],
  ['poster-37', '离场', '掌声还在。', 'creative', 540, 960],
  ['poster-38', 'BOSS直招', '现挑现上岗', 'creative', 540, 960],
  ['poster-39', 'DON’T LOOK DOWN', 'YOU JUST DID.', 'creative', 540, 960],
  ['poster-40', '一线', '别挂，我在听。', 'creative', 540, 960],
  ['poster-41', 'JAZZ', 'MISS A BEAT. MAKE A NEW ONE.', 'creative', 540, 960],
  ['poster-43', 'SOFT', 'Hold me like this.', 'creative', 540, 960],
  ['poster-44', 'ECHO', 'THE CITY ANSWERS BACK.', 'creative', 540, 960],

  // 2026-12-11
  ['poster-24', '今天，戴点什么？', 'Z时代智能戒指', 'creative', 600, 800],
  ['poster-25', '接住，到你了！', 'Z时代智能戒指', 'creative', 600, 800],
  ['poster-26', '这一身，就搭这枚。', 'Z时代智能戒指', 'creative', 600, 800],
  ['poster-27', '今天的状态非常 OK！', 'Z时代智能戒指', 'creative', 600, 800],
  ['poster-28', '当心，我圈住你了', 'Z时代智能戒指', 'creative', 600, 800],
  ['poster-29', 'XMAS MART', '海报设计', 'creative', 600, 800],
  ['poster-30', 'BOO EXPRESS', '海报设计', 'creative', 600, 800],
  ['poster-31', '小野开箱', '海报设计', 'creative', 600, 800],

  // 2026-12-08
  ['poster-22', '小野 · 桌面日常', 'IP 场景海报', '3d', 480, 600],
  ['poster-23', '小野 · 上楼开工', 'Y2K 角色海报', '3d', 480, 640],

  // 早期作品
  ['poster-01', 'JAGAT', '字体与版式', 'creative', 675, 900],
  ['poster-06', 'HEARTBEAT SIGNAL', '3D 视觉探索', '3d', 675, 900],
  ['poster-19', 'JAGAT / RED', '材质与光影', '3d', 506, 900],
  ['poster-20', 'YOUR WORLD', '邮筒与宇宙', '3d', 675, 900],
  ['poster-18', 'FRIENDS BY YOUR SIDE', '3D 视觉', '3d', 675, 900],
  ['poster-02', '透明杯体视觉', '材质探索', '3d', 675, 900],
  ['poster-04', '朋友尽在身边', 'JAGAT · 杯体光影', 'creative', 506, 900],
  ['poster-09', '液态情绪', 'JAGAT · 材质与光效', '3d', 506, 900],
  ['poster-15', '大西瓜', '视觉探索', 'creative', 675, 900],
  ['poster-11', '咬住财富', '活动视觉', 'operations', 506, 900],
  ['poster-12', '哪吒', '视觉探索', 'illustration', 506, 900],
  ['poster-08', '万圣节海报', '活动视觉', 'operations', 415, 900],
  ['poster-17', '卷轴寻宝', '活动视觉', 'operations', 506, 900],
  ['poster-16', '成都寻宝', '活动视觉', 'operations', 506, 900],
  ['poster-07', 'JAGAT 商店', '活动视觉', 'operations', 506, 900],
  ['poster-10', '印尼专场', '活动视觉', 'operations', 506, 900],
  ['poster-03', 'COIN HUNT', '活动视觉', 'operations', 569, 900],
  ['poster-13', '联名活动', '视觉设计', 'illustration', 506, 900],
];

export const posters = posterEntries.map(([id, title, caption, category, width, height]) => ({
  id,
  title,
  caption,
  category,
  src: `/assets/${id}.webp`,
  width, height,
  thumb: `/assets/${id}-thumb.webp`
}));

export const posterCategories = [
  {id: 'illustration', name: '插画', english: 'ILLUSTRATION', cover: '/assets/poster-12.webp'},
  {id: '3d', name: '3D', english: '3D EXPLORATIONS', cover: '/assets/poster-06.webp'},
  {id: 'creative', name: '创意', english: 'CREATIVE VISUALS', cover: '/assets/poster-01.webp'},
  {id: 'operations', name: '运营', english: 'CAMPAIGN VISUALS', cover: '/assets/poster-16.webp'}
];

// Pending records preserve the existing archive slots for future projects.
export const pendingProjects = [
  ...Array.from({length: 7}, (_, index) => ({
    id: `brand-${index + 4}`,
    title: `品牌项目 ${String(index + 4).padStart(2, '0')}`,
    category: 'brand',
    fields: ['品牌介绍', '视觉识别', '设计过程', '应用展示']
  })),
  ...Array.from({length: 3}, (_, index) => ({
    id: `campaign-${index + 3}`,
    title: `活动项目 ${String(index + 3).padStart(2, '0')}`,
    category: 'campaign',
    fields: ['活动背景', '主视觉设计', '运营物料', '现场与成果']
  })),
  ...Array.from({length: 5}, (_, index) => ({
    id: `case-${index + 1}`,
    title: `项目经历 ${String(index + 1).padStart(2, '0')}`,
    category: 'experience',
    fields: ['项目背景与目标', '个人职责与分工', '设计过程与方案', '落地成果与复盘']
  }))
].filter(project => !filledProjectSlots[project.id]);

export const motionStudies = [
  {
    id: 'video-may',
    title: '液态情绪 · 动效',
    caption: '现有动效选录',
    src: '/assets/video-may.mp4',
    poster: '/assets/video-may.webp',
    width: 720, height: 1280
  },
  {
    id: 'video-treasure',
    title: '卷轴寻宝 · 动效',
    caption: 'JAGAT 寻宝活动视觉选录',
    src: '/assets/video-treasure.mp4',
    poster: '/assets/video-treasure.webp',
    width: 720, height: 1280
  }
];
