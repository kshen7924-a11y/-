const image = (name, alt, width, height, kind) => ({
  src: `/assets/gemring-case/${name}.webp`, alt, width, height, kind
});

export const gemringCase = {
  hero: image('hero', 'GEMRING 智能戒指视觉设计，黑色与银色产品特写', 1728, 1080),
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
      text: '黑色外盒与侧掀内盒组织开箱。圆形卡位固定充电座，指模盒为八种尺寸分别留槽。',
      lead: image('packaging-mockup', 'GEMRING 黑色包装、内盒、充电座和线材', 1332, 1332, '包装效果图'),
      images: [
        image('packaging-01', '外包装盒展开与折叠结构', 2000, 1125, '结构原稿'),
        image('packaging-02', '内盒上下盖、围边与合页', 2000, 1125, '结构原稿'),
        image('packaging-03', '充电座内托与圆形卡位', 2000, 1125, '结构原稿'),
        image('packaging-04', '指模内托与 7–14 号分槽', 2000, 1125, '结构原稿')
      ]
    },
    {
      id: 'amazon', nav: '电商视觉', title: '从识别产品，到看懂怎么选',
      text: '亚马逊主图先呈现戒指外观，再交代选尺与功能。A+ 详情和中文商品图用不同画幅展示 App 和佩戴场景。',
      images: [],
      groups: [
        {
          title: '亚马逊英文商品图',
          images: [
            image('amazon-product', '白底产品主图 · 黑色戒指斜角', 1200, 1500),
            image('amazon-sizing', '商品图 · 选尺流程与指模', 1200, 1500),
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
