const image = (name, alt, width, height, kind) => ({
  src: `/assets/gemring-case/${name}.webp`, alt, width, height, kind
});

const ringDetail = image('amazon-product', '斜角产品图中的拉丝戒面和内圈', 1200, 1500, '商品图原稿');
const fitTray = image('packaging-04', '指模内托 · 7–14 号各有一个卡位', 2000, 1125, '结构原稿');
const fitGuide = image('amazon-sizing', '商品图 · 先试指模，再选戒指尺码', 1200, 1500, '商品图原稿');

export const gemringCase = {
  hero: image('hero', 'GEMRING 智能戒指视觉设计，黑色与银色产品特写', 1728, 1080),
  ringDetail,
  sizeSelection: {
    title: '买戒指之前，先选对尺码',
    text: '商品图先解释怎样试戴，指模盒把 7–14 号按顺序放进八个卡位。用户在下单前有步骤可照着做，拿到指模后也能顺着编号找到要试的尺寸。',
    images: [fitGuide, fitTray]
  },
  role: '负责 Logo 与品牌识别、包装设计、电商主图与 A+ 详情视觉、广告素材及独立站视觉。',
  note: '来源：品牌规范、包装设计稿、电商与广告原稿、中文独立站实录。',
  sections: [
    {
      id: 'identity', nav: '品牌识别', title: '一套识别，适配不同尺度',
      text: '几何字标与手写 Gem 标记适配戒面、盒盖与网页。规范覆盖标志组合、深浅底色和中英文字体。',
      lead: image('product-colors', '黑色、银色、香槟金、玫瑰金四款戒指', 1440, 490, '产品原图整理'),
      images: []
    },
    {
      id: 'packaging', nav: '包装', title: '从盒盖到每一个卡位',
      text: '侧掀式内盒组织开箱顺序。充电座放入圆形内托，内外盒结构图交代折叠、开合与固定方式。',
      lead: image('packaging-mockup', 'GEMRING 黑色包装、内盒、充电座和线材', 1332, 1332, '包装效果图'),
      images: [
        image('packaging-01', '外包装盒展开与折叠结构', 2000, 1125, '结构原稿'),
        image('packaging-02', '内盒上下盖、围边与合页', 2000, 1125, '结构原稿'),
        image('packaging-03', '充电座内托与圆形卡位', 2000, 1125, '结构原稿'),
        fitTray
      ]
    },
    {
      id: 'amazon', nav: '电商视觉', title: '从识别产品，到看懂怎么选',
      text: '主图交代产品外观，选尺之后才展开功能与佩戴方式。英文 A+ 让产品和 App 并排，中文商品图用图标和佩戴场景分担说明。',
      images: [],
      groups: [
        {
          title: '亚马逊英文商品图',
          images: [
            ringDetail,
            fitGuide,
            image('amazon-sleep-card', '商品图 · 睡眠功能界面', 1200, 1500)
          ]
        },
        {
          title: '亚马逊英文 A+ 详情',
          images: [
            image('amazon-aplus-hero', 'A+ 首屏 · 双角度产品呈现', 1800, 1350),
            image('amazon-aplus-app', 'A+ 功能模块 · App 界面与信息层级', 1800, 1350),
            image('amazon-aplus-energy', 'A+ 场景模块 · 办公与能量信息', 1800, 1350),
            image('amazon-aplus-wear', 'A+ 场景模块 · 睡眠佩戴细节', 1800, 1350)
          ]
        },
        {
          title: '中文电商视觉',
          images: [
            image('amazon-cn-overview', '中文功能图 · 图标与功能概览', 1800, 1800),
            image('amazon-cn-wear', '中文场景图 · 睡眠与佩戴', 1800, 1800)
          ]
        }
      ]
    },
    {
      id: 'advertising', nav: '广告视觉', title: '同一产品，三种广告切入点',
      text: '三张英文竖版广告分别突出戒指材质、日常与运动佩戴、App 界面。',
      images: [
        image('ad-01', '多色戒指 · 水面静物', 1080, 1920),
        image('ad-02', '日常与运动 · 双场景佩戴', 1080, 1920),
        image('ad-03', '戒指与 App · 功能视觉', 1080, 1920)
      ]
    },
    {
      id: 'storefront', nav: '独立站', title: '把戒指放回日常使用场景',
      text: '首页从戒指特写切入，再用生活场景与 App 界面展示使用体验。',
      lead: image('storefront', '独立站首页 · 产品首屏、生活场景与 App 界面', 1245, 720, '中文独立站实录'),
      mobileViews: [
        image('storefront-product', '独立站 · 产品首屏', 356, 560, '中文独立站实录'),
        image('storefront-lifestyle', '独立站 · 生活场景', 326, 404, '中文独立站实录'),
        image('storefront-app', '独立站 · App 界面', 356, 513, '中文独立站实录')
      ],
      images: [],
      link: {href: 'https://shop.gemring.ai/zh', label: '查看 GEMRING 中文独立站'}
    }
  ]
};
