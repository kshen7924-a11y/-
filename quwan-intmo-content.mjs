const image = (src, alt, width, height, kind = '原项目设计') => ({src, alt, width, height, kind});
const original = (name, alt, width, height) => image(`/assets/quwan-intmo-additions/${name}.webp`, alt, width, height);
const selected = (name, alt, width, height) => image(`/assets/quwan-case/${name}.webp`, alt, width, height);
const mockup = (name, alt) => image(`/assets/quwan-case/${name}.webp`, alt, 1536, 1024, '作品集补作 · AI 效果图');

const hero = original('cover', 'INTMO 趣玩云集 · 橙底白字品牌标志', 1440, 1019);

export const quwanIntmo = {
  story: [
    {tag: '01   /   Wayfinding', title: '一次寻路，三个判断', text: '我把一段从扶梯口通往支路的动线标在原图上。沿路看过去，楼层信息、客流导向和通道指引依次出现，每块牌只需回答当下的问题。'},
    {tag: '02   /   Production', title: '把设计交到制作现场', text: '图纸先说清位置和比例，再用样板检查材料、发光与安装细节。下面用幕墙字为例，拆开项目规范中需要核对的三件事。'},
    {tag: '03   /   Leasing', title: '屏幕变窄，信息换位', text: '招商标题和放射图形负责让人停下来，商户信息留给愿意多看一眼的人。两种画幅保留同一组内容，改变的是阅读顺序。'},
    {tag: '04　/　Visual identity', title: '把两个圆连起来', text: '双圆相接，形成趣玩云集的图形标志。橙底反白用在需要远距离辨识的画面上，单色版本保留同样的轮廓和间距。'}
  ],
  id: 'quwan-intmo',
  title: '趣玩云集商场',
  subtitle: '商业地产视觉 · 品牌、招商与导视落地',
  category: 'brand',
  label: 'BRAND / WAYFINDING',
  color: '#e6441c',
  cover: hero.src,
  hero,
  description: '贵阳金融北城的社区商业项目，覆盖标志识别、商户招商与场内导视。',
  role: '独立完成商场标志、招商视觉与广告物料设计，并负责导视系统设计与落地。',
  outcome: '标志规范、三种画幅的招商大屏、品牌及节日海报、导视规范、标识点位与车库分区方案。',
  note: '标志、海报、招商与导视图纸来自项目原稿。空间效果图为作品集补作。',
  sections: [
    {
      id: 'identity',
      title: '让社区商业一眼可辨',
      nav: '品牌识别',
      text: '用相连的双圆建立识别，通过标准制图、橙白和黑白版本规范不同底色下的组合。',
      images: [
        original('01-01', 'INTMO 标志标准制图与品牌橙', 1440, 1019),
        original('01-02', '品牌橙底反白与浅底橙色组合', 1440, 1019),
        original('01-03', '黑白印刷使用的标志组合', 1440, 1019)
      ]
    },
    {
      id: 'leasing',
      title: '一套招商主视觉，三种屏幕版式',
      nav: '招商传播',
      text: '大号招商标题和放射图形是三种画幅共同的阅读起点。超宽屏和横屏把商户信息放在左侧，近竖屏改到底部，给主标题留出足够的宽度。',
      mockup: mockup('mockup-leasing', '招商大屏在商业中庭的展示效果'),
      images: [
        selected('leasing-wide', '超宽屏 · 1884 × 801，信息栏左置', 1884, 801),
        selected('leasing-standard', '横屏 · 1583 × 832，信息栏左置', 1583, 832),
        selected('leasing-portrait', '近竖屏 · 1408 × 1536，信息栏下移', 1408, 1536)
      ]
    },
    {
      id: 'advertising',
      title: '把开场的热闹延续到日常',
      nav: '海报与广告',
      text: '角色插画延展到品牌与节日海报。灯箱效果图呈现走廊里的观看尺度。',
      mockup: mockup('mockup-lightbox', '品牌海报在商场走廊的灯箱展示效果'),
      images: [
        selected('poster-brand', '品牌宣传海报 · 走！趣玩来都来了！', 1125, 2436),
        selected('poster-season', '节日海报 · 圣诞节', 1125, 2436)
      ]
    },
    {
      id: 'wayfinding',
      title: '从认出商场，到找对方向',
      nav: '导视与落地',
      text: '平面图先确定人在什么位置需要指引。箭头、楼层号和设施图标规定牌面怎么读，空间效果图则展示立式楼层牌与悬挂方向牌如何配合。幕墙与车库沿用同一套识别规则。',
      mockup: mockup('mockup-wayfinding', '室内立式楼层牌与悬挂式方向牌的组合效果'),
      images: [
        selected('wayfinding-schedule', '导视设计管理流程 · 设计与制作阶段', 1034, 1462),
        selected('wayfinding-placement', '导视点位布置 · 平面示意', 1034, 1462),
        selected('wayfinding-facade', '幕墙发光立体字 · 应用规范及早期标志示意', 1034, 1462),
        original('02-01', '导视标识色彩规范', 1019, 1440),
        original('02-02', '方向箭头与公共设施图标规范', 1019, 1440),
        selected('wayfinding-parking', '车库分区 · 字母与色彩规范', 1034, 1462)
      ]
    }
  ]
};
