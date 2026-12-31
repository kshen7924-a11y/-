// The original brand manual, production drawings and later portfolio concepts
// have different sources. Preserve those distinctions in the gallery titles.
const plate = (file, alt) => ({src: '/assets/jagat-case/' + file, alt});
export const jagatEdition = [
  {
    title: '在地图上见',
    text: '两杯果汁在地图上碰头。换到城市海报里，朋友们直接从屏幕里走了出来。',
    images: [
      plate('signature.svg', 'JAGAT / JAGA IP'),
      plate('meetup.webp', '主视觉提案 · 两杯果汁在好友地图上碰头'),
      plate('cup.webp', '圆盖饮品杯生产稿 · 杯身展开与白色图形'),
      plate('cup-proof.webp', '圆盖饮品杯原稿 · 正背面标志位置'),
      plate('meet.webp', '城市海报 · 把附近，变成见面'),
      plate('out.webp', '城市海报 · 把好友，拽出家门'),
      plate('play.webp', '城市海报 · 把城市，玩成乐园')
    ]
  },
  {
    title: '从一只果汁杯开始',
    text: '我把杯里起伏的液面延伸到字母 J，让果汁杯和像素字标连成一体。',
    images: [
      plate('anatomy.webp', '原规范 · 杯形图标与像素字标的组合关系'),
      plate('ios.webp', '原规范 · iOS 应用图标网格'),
      plate('monochrome.webp', '单色字标组合 · 黑底反白与黄底黑标'),
      plate('lettering.webp', '原规范字样 · 阿里巴巴普惠体 2.0、Poppins 与 Jagat Font V3'),
      plate('lights.webp', '平安夜海报 · 窗户里的灯光拼成果汁杯'),
      plate('footsteps.webp', '平安夜海报 · 雪地里的街灯勾出定位点')
    ]
  },
  {
    title: 'JAGA 在路上',
    text: '杯盖是帽子，吸管跟着动作晃。给 JAGA 一块滑板，让它沿着地图上的路线去见朋友。',
    images: [
      plate('onmyway.webp', '角色海报提案 · JAGA 踩着滑板穿过街口')
    ]
  },
  {
    title: '把地图带出门',
    text: '滑板留给整幅海报，T 恤背面排满渐变字标。小到一枚徽章，只留一只杯子。',
    images: [
      plate('streetwear.webp', '穿着效果提案 · 滑板场上的渐变背印'),
      plate('tee.webp', 'T 恤生产稿 · 正背印花布局'),
      plate('enamel.webp', '徽章效果提案 · 杯形与轨道图案'),
      plate('pins.webp', '徽章生产稿 · 四款造型、尺寸与工艺'),
      plate('backing.webp', '背卡生产稿 · 正背面与印刷规格'),
      plate('luggage.webp', '贴纸效果提案 · 银色行李箱上的图形组合'),
      plate('stickers.webp', '贴纸生产稿 · 品牌图形全切刀线'),
      plate('emoji.webp', '贴纸生产稿 · 表情系列全切刀线'),
      plate('deck.webp', '滑板效果提案 · ON MY WAY! 板底图案')
    ]
  },
  {
    title: '你在哪儿？我在这儿！',
    text: '两位朋友隔着画面对望。粉黄路线穿过三张海报，把一次问答连成一张地图。',
    images: [
      plate('where.webp', '海报提案 01 · 你在哪儿？'),
      plate('map.webp', '海报提案 02 · 在地图上见'),
      plate('here.webp', '海报提案 03 · 我在这儿！'),
      plate('street.webp', '户外场景提案 · 滑板场外的三联海报')
    ]
  }
];
