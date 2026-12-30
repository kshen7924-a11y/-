const asset = (name, alt, width = 1680, height = 945) => ({
  src: `/assets/fu-jen-campus/${name}.webp`,
  alt,
  width,
  height
});

const hero = asset('kv', 'JAGAT 情報局原活动主视觉，含等高线、放大镜和信箱图形');

export const fuJenCampus = {
  id: 'fu-jen-campus',
  role: '作为主设计师，确定校园活动的视觉方向，与团队共同完善线上线下物料及限定徽章，并跟进落地。',
  title: '辅仁大学线下活动',
  subtitle: 'JAGAT 情報局 · 校园推广与限定徽章',
  category: 'campaign',
  label: 'CAMPAIGN / JAGAT',
  color: '#181815',
  cover: hero.src,
  previewCover: '/assets/fu-jen-campus/cover-portrait.webp',
  description: '在辅大市集推广地图社交 App JAGAT，用摊位和限定徽章把校园触点接到站内。',
  hero,
  badge: asset('badge-card', '原稿中的笨鸟徽章与黄色等高线背卡组合示意', 525, 525),
  sections: [
    {
      id: 'identity',
      nav: '视觉定调',
      title: '把校园画成一张情报地图',
      text: '用地图等高线做底，搭配放大镜、信箱与定位标记。亮粉和荧光绿贯穿「情报局」的活动物料。',
      images: [
        asset('visual-elements', '原稿 · 放大镜、信箱、定位图标与其他活动图形'),
        asset('title-studies', '原稿 · JAGAT 情報局活动标题的字形和组合探索')
      ]
    },
    {
      id: 'touchpoints',
      nav: '校园与站内',
      title: '从校园摊位走到 App 里',
      text: '摊位负责吸引注意，流程图解释参与方式，站内 H5 接续体验。实体徽章把同一套校园识别带回日常。',
      images: [
        asset('booth', '原稿 · 輔大市集活动帐篷与摊位贴图设计'),
        asset('campaign-posters', '原稿 · 迷霧重重、超讚der、天菜店家三张活动主题海报'),
        asset('participation', '原稿 · JAGAT 产品介绍与线下参与流程图'),
        asset('in-app-h5', '原稿 · JAGAT 情報局站内活动 H5'),
        asset('in-app-assets', '原稿 · 站内群聊 Banner、弹窗和侧边栏图标'),
        asset('capsule-machine', '原稿 · 校园活动扭蛋机的外观物料设计')
      ]
    },
    {
      id: 'badge',
      nav: '限定徽章',
      title: '一枚只属于辅仁的徽章',
      text: '以 JAGAT 饮料杯轮廓设计笨鸟徽章，搭配黄色等高线背卡。原稿保留坐标刻字与双固定件。',
      images: [
        asset('badge-spec', '原稿 · 辅仁限定实体徽章的正背面、背卡与组合示意')
      ]
    },
    {
      id: 'poster',
      nav: '宣传海报',
      title: '校友集合！',
      text: '延续原活动配色，用限定徽章和「校友集合」邀请同学到市集认识 JAGAT。',
      images: [
        asset('market-poster', '作品集补作 · 校友集合！輔大市集宣传海报', 1050, 1350)
      ]
    }
  ]
};
