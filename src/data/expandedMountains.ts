import type { Difficulty, Mountain } from "../types/mountain";

type Seed = {
  id: string;
  name: string;
  alias?: string[];
  province: string;
  city: string;
  county: string;
  lat: number;
  lng: number;
  altitude: number;
  types: string[];
  difficulty: Difficulty;
  route: string;
  distance: number;
  climb: number;
  duration: string;
  summary: string;
  sects?: string[];
  martialNature?: "传统武术" | "文学意象" | "传统与文学交织";
  lore?: string[];
  highlights?: string[];
  visitNote?: string;
  recommendation?: number;
};

const martialProfiles: Record<string, { nature: "传统武术" | "文学意象" | "传统与文学交织"; lore: string[] }> = {
  songshan: { nature: "传统与文学交织", lore: ["少林武术具有现实传承谱系", "少林派在武侠文学中被不断重塑"] },
  qingchengshan: { nature: "传统与文学交织", lore: ["青城武术与道教养生传统相关", "青城派也是多部武侠作品中的门派意象"] },
  kongtongshan: { nature: "传统与文学交织", lore: ["崆峒武术具有地方传承", "崆峒派在武侠小说中常被列入西北门派"] },
  kunlunshan: { nature: "文学意象", lore: ["昆仑派主要属于武侠文学谱系", "昆仑山系在神话与小说中常被赋予秘境色彩"] },
  cangshan: { nature: "文学意象", lore: ["点苍派取名自点苍山", "门派形象主要由近现代武侠文学传播"] },
  zhongnanshan: { nature: "文学意象", lore: ["全真教具有真实历史背景", "古墓派属于文学虚构设定"] },
  "hengshan-north": { nature: "文学意象", lore: ["恒山派是武侠文学中的代表性门派", "需与现实北岳宗教传统区分"] },
};

function makeMountain(seed: Seed): Mountain {
  const routeStops = seed.route.split(" - ");
  const martialProfile = martialProfiles[seed.id];
  const martialArts = seed.sects
    ? {
        sects: seed.sects,
        note: "门派归属兼采传统武术与武侠文学意象；虚构设定不等同于现实组织沿革。",
        nature: seed.martialNature ?? martialProfile?.nature ?? "文学意象",
        lore: seed.lore ?? martialProfile?.lore ?? [],
      }
    : undefined;

  return {
    id: seed.id,
    name: seed.name,
    alias: seed.alias ?? [],
    province: seed.province,
    city: seed.city,
    county: seed.county,
    location: { lat: seed.lat, lng: seed.lng },
    altitude: seed.altitude,
    type: seed.sects ? [...seed.types, "武侠名山"] : seed.types,
    martialArts,
    highlights: seed.highlights ?? seed.types.slice(0, 3),
    visitNote: seed.visitNote ?? "开放范围、预约要求与天气变化请以景区当日公告为准。",
    difficulty: seed.difficulty,
    suitableForBeginners: seed.difficulty === "轻松",
    recommendedSeason: ["春季", "秋季"],
    recommendation: seed.recommendation ?? 86,
    hiking: {
      mainRoute: seed.route,
      distanceKm: seed.distance,
      elevationGainM: seed.climb,
      durationHours: seed.duration,
      startPoint: routeStops[0],
      endPoint: routeStops[routeStops.length - 1] ?? seed.name,
      isLoop: false,
      ticketRequired: true,
      reservationRequired: false,
      supplyPoints: ["游客中心", "景区服务点"],
      riskTips: ["天气与开放范围变化较快，出发前以景区公告为准", "不进入未开放区域"],
      gearTips: ["防滑徒步鞋", "雨具", "饮水", "防晒用品"],
    },
    culture: {
      summary: seed.summary,
      stories: seed.sects ? [`${seed.name}在武术传统与武侠叙事中形成了鲜明的门派意象。`] : [],
      poems: [],
      figures: [],
      allusions: seed.sects ?? [],
      significance: seed.summary,
    },
    description: `${seed.name}位于${seed.province}${seed.city}${seed.county}，兼具自然地貌、地方文化与山岳旅行价值。`,
    coverImage: `/images/mountains/${seed.id}.jpg`,
    tags: [seed.county, ...seed.types.slice(0, 2), ...(seed.sects ?? [])],
  };
}

const seeds: Seed[] = [
  { id: "songshan", name: "嵩山", alias: ["中岳"], province: "河南省", city: "郑州市", county: "登封市", lat: 34.489, lng: 112.958, altitude: 1492, types: ["五岳", "文化名山", "世界遗产"], difficulty: "中等", route: "嵩阳书院 - 峻极峰", distance: 11.5, climb: 980, duration: "5-7小时", summary: "中岳嵩山汇集地质遗迹、嵩阳书院与少林文化，是理解中国山岳文明的重要坐标。", sects: ["少林派"], recommendation: 96 },
  { id: "qingchengshan", name: "青城山", province: "四川省", city: "成都市", county: "都江堰市", lat: 30.905, lng: 103.57, altitude: 1260, types: ["道教名山", "世界遗产"], difficulty: "轻松", route: "建福宫 - 天师洞 - 老君阁", distance: 8.2, climb: 620, duration: "4-6小时", summary: "青城山以幽深林壑和道教宫观闻名，也是武侠作品中青城派最常见的地理原型。", sects: ["青城派"], recommendation: 94 },
  { id: "kongtongshan", name: "崆峒山", province: "甘肃省", city: "平凉市", county: "崆峒区", lat: 35.542, lng: 106.53, altitude: 2123, types: ["道教名山", "文化名山"], difficulty: "中等", route: "崆峒古镇 - 中台 - 皇城", distance: 10.6, climb: 860, duration: "5-7小时", summary: "崆峒山兼具丹霞峰林、道教文化和崆峒武术传统。", sects: ["崆峒派"], recommendation: 90 },
  { id: "kunlunshan", name: "昆仑山", alias: ["万山之祖"], province: "青海省", city: "海西蒙古族藏族自治州", county: "格尔木市", lat: 35.66, lng: 94.16, altitude: 6178, types: ["雪山", "高海拔", "文化名山"], difficulty: "困难", route: "昆仑山口 - 观景台", distance: 6, climb: 180, duration: "2-3小时", summary: "昆仑山横亘西部，在古代神话与武侠文学中都是极具想象力的山系。", sects: ["昆仑派"], recommendation: 91 },
  { id: "cangshan", name: "苍山", alias: ["点苍山"], province: "云南省", city: "大理白族自治州", county: "大理市", lat: 25.67, lng: 100.12, altitude: 4122, types: ["雪山", "高山草甸", "文化名山"], difficulty: "中等", route: "感通寺 - 玉带云游路 - 中和寺", distance: 13, climb: 650, duration: "5-7小时", summary: "苍山十九峰与洱海相望，点苍之名也进入了近现代武侠小说的门派谱系。", sects: ["点苍派"], recommendation: 93 },
  { id: "zhongnanshan", name: "终南山", alias: ["南山"], province: "陕西省", city: "西安市", county: "长安区", lat: 33.95, lng: 108.8, altitude: 2604, types: ["道教名山", "文化名山"], difficulty: "中等", route: "南五台入口 - 灵应台 - 观音台", distance: 12, climb: 900, duration: "6-8小时", summary: "终南山连接隐逸传统、道教文化与关中地理，在武侠叙事中常与全真及古墓意象相连。", sects: ["全真派", "古墓派"], recommendation: 92 },
  { id: "hengshan-north", name: "恒山", alias: ["北岳"], province: "山西省", city: "大同市", county: "浑源县", lat: 39.67, lng: 113.73, altitude: 2017, types: ["五岳", "道教名山"], difficulty: "中等", route: "恒宗殿 - 会仙府 - 天峰岭", distance: 8.5, climb: 700, duration: "4-6小时", summary: "北岳恒山峰峦连绵，悬空寺与北岳文化共同构成其辨识度。", sects: ["恒山派"], recommendation: 91 },
  { id: "hengshan-south", name: "衡山", alias: ["南岳"], province: "湖南省", city: "衡阳市", county: "南岳区", lat: 27.254, lng: 112.655, altitude: 1300, types: ["五岳", "文化名山"], difficulty: "中等", route: "胜利坊 - 半山亭 - 祝融峰", distance: 14, climb: 1100, duration: "6-8小时", summary: "南岳衡山以祝融峰、宗教建筑群和云海景观著称。", recommendation: 92 },
  { id: "wuyishan", name: "武夷山", province: "福建省", city: "南平市", county: "武夷山市", lat: 27.72, lng: 117.68, altitude: 2158, types: ["世界遗产", "丹霞地貌", "文化名山"], difficulty: "中等", route: "武夷宫 - 天游峰 - 桃源洞", distance: 9.8, climb: 620, duration: "4-6小时", summary: "武夷山以丹霞峰林、九曲溪和朱子文化闻名。", recommendation: 95 },
  { id: "sanqingshan", name: "三清山", province: "江西省", city: "上饶市", county: "玉山县", lat: 28.9, lng: 118.06, altitude: 1819, types: ["道教名山", "世界遗产", "花岗岩峰林"], difficulty: "中等", route: "南部索道 - 西海岸 - 阳光海岸", distance: 13.5, climb: 720, duration: "6-8小时", summary: "三清山以花岗岩奇峰、云海与道教遗存构成独特山岳景观。", recommendation: 94 },
  { id: "tianshan", name: "天山博格达峰", alias: ["博格达峰"], province: "新疆维吾尔自治区", city: "昌吉回族自治州", county: "阜康市", lat: 43.8, lng: 88.33, altitude: 5445, types: ["雪山", "高海拔", "冰川"], difficulty: "困难", route: "天池游客中心 - 湖畔观景线", distance: 8, climb: 280, duration: "3-4小时", summary: "博格达峰是东部天山醒目的雪峰，冰川、森林与高山湖泊层次鲜明。", recommendation: 93 },
  { id: "namjagbarwa", name: "南迦巴瓦峰", province: "西藏自治区", city: "林芝市", county: "米林市", lat: 29.63, lng: 95.06, altitude: 7782, types: ["雪山", "高海拔", "峡谷"], difficulty: "困难", route: "索松村 - 雅鲁藏布大峡谷观景线", distance: 7, climb: 260, duration: "3-4小时", summary: "南迦巴瓦峰矗立于雅鲁藏布大峡谷一带，是中国东喜马拉雅的标志性高峰。", recommendation: 97 },
  { id: "gonggashan", name: "贡嘎山", alias: ["蜀山之王"], province: "四川省", city: "甘孜藏族自治州", county: "康定市", lat: 29.595, lng: 101.88, altitude: 7508, types: ["雪山", "高海拔", "冰川"], difficulty: "困难", route: "冷嘎措村 - 冷嘎措观景线", distance: 12, climb: 780, duration: "6-8小时", summary: "贡嘎山是横断山系大雪山主峰，巨大的相对高差塑造了极强的视觉张力。", recommendation: 97 },
  { id: "kailash", name: "冈仁波齐", province: "西藏自治区", city: "阿里地区", county: "普兰县", lat: 31.067, lng: 81.311, altitude: 6656, types: ["雪山", "高海拔", "文化名山"], difficulty: "困难", route: "塔钦 - 止热寺 - 卓玛拉山口 - 塔钦", distance: 52, climb: 1500, duration: "2-3天", summary: "冈仁波齐拥有独特的峰体轮廓，是多种宗教传统共同尊崇的神山。", recommendation: 96 },
  { id: "jiuhuashan", name: "九华山", province: "安徽省", city: "池州市", county: "青阳县", lat: 30.48, lng: 117.8, altitude: 1342, types: ["佛教名山", "文化名山"], difficulty: "中等", route: "九华街 - 百岁宫 - 天台峰", distance: 12.5, climb: 860, duration: "6-8小时", summary: "九华山是中国佛教名山之一，以花岗岩峰丛、寺院群与地藏文化著称。", recommendation: 94 },
  { id: "putuoshan", name: "普陀山", province: "浙江省", city: "舟山市", county: "普陀区", lat: 30.0, lng: 122.39, altitude: 291, types: ["佛教名山", "海岛", "文化名山"], difficulty: "轻松", route: "普济寺 - 法雨寺 - 佛顶山", distance: 9, climb: 300, duration: "4-5小时", summary: "普陀山以海岛山岳、观音文化和寺院建筑群形成独特的人文景观。", recommendation: 91 },
  { id: "longhushan", name: "龙虎山", province: "江西省", city: "鹰潭市", county: "贵溪市", lat: 28.1, lng: 116.96, altitude: 247, types: ["道教名山", "丹霞地貌", "世界遗产"], difficulty: "轻松", route: "游客中心 - 象鼻山 - 无蚊村", distance: 8.8, climb: 260, duration: "4-5小时", summary: "龙虎山融合丹霞地貌、泸溪河与天师道文化。", recommendation: 90 },
  { id: "qiyunshan", name: "齐云山", province: "安徽省", city: "黄山市", county: "休宁县", lat: 29.81, lng: 118.03, altitude: 585, types: ["道教名山", "丹霞地貌"], difficulty: "轻松", route: "登封桥 - 月华街 - 最高峰", distance: 7.5, climb: 480, duration: "4-5小时", summary: "齐云山以丹霞崖壁、摩崖题刻和道教宫观著称。", recommendation: 87 },
  { id: "laoshan", name: "崂山", province: "山东省", city: "青岛市", county: "崂山区", lat: 36.18, lng: 120.62, altitude: 1133, types: ["道教名山", "海滨山岳"], difficulty: "中等", route: "仰口 - 觅天洞 - 天苑", distance: 8, climb: 620, duration: "4-6小时", summary: "崂山濒临黄海，将花岗岩峰体、海景与道教文化汇于一处。", recommendation: 90 },
  { id: "maoshan", name: "茅山", province: "江苏省", city: "镇江市", county: "句容市", lat: 31.78, lng: 119.31, altitude: 372, types: ["道教名山", "文化名山"], difficulty: "轻松", route: "游客中心 - 九霄万福宫 - 顶宫", distance: 6.5, climb: 310, duration: "3-4小时", summary: "茅山是上清派的重要祖庭，峰体不高却拥有深厚的道教文化积淀。", recommendation: 86 },
  { id: "fanjingshan", name: "梵净山", province: "贵州省", city: "铜仁市", county: "江口县", lat: 27.91, lng: 108.69, altitude: 2572, types: ["佛教名山", "世界遗产", "生态保护"], difficulty: "中等", route: "黑湾河山门 - 蘑菇石 - 红云金顶", distance: 9.5, climb: 1250, duration: "6-8小时", summary: "梵净山是武陵山脉主峰，红云金顶、蘑菇石与黔金丝猴栖息地共同构成其自然与文化辨识度。", highlights: ["红云金顶", "蘑菇石", "原始森林"], recommendation: 95 },
  { id: "yandangshan", name: "雁荡山", province: "浙江省", city: "温州市", county: "乐清市", lat: 28.37, lng: 121.06, altitude: 1150, types: ["火山地貌", "文化名山", "奇峰飞瀑"], difficulty: "中等", route: "灵峰 - 灵岩 - 大龙湫", distance: 12, climb: 620, duration: "6-8小时", summary: "雁荡山以流纹质火山岩塑造的峰、嶂、洞、瀑闻名，灵峰夜景与大龙湫是代表性景观。", highlights: ["灵峰夜景", "大龙湫", "火山岩峰林"], recommendation: 93 },
  { id: "jinggangshan", name: "井冈山", province: "江西省", city: "吉安市", county: "井冈山市", lat: 26.59, lng: 114.17, altitude: 1779, types: ["文化名山", "红色文化", "生态保护"], difficulty: "中等", route: "黄洋界 - 八角楼 - 茨坪", distance: 11, climb: 520, duration: "5-7小时", summary: "井冈山位于罗霄山脉中段，山地生态、黄洋界景观与近现代历史记忆在此交汇。", highlights: ["黄洋界", "五指峰", "杜鹃林"], recommendation: 91 },
  { id: "wutongshan", name: "梧桐山", province: "广东省", city: "深圳市", county: "罗湖区", lat: 22.58, lng: 114.2, altitude: 943, types: ["城市周边山", "徒步路线", "海滨山岳"], difficulty: "中等", route: "梧桐山北门 - 好汉坡 - 大梧桐", distance: 11.8, climb: 900, duration: "5-7小时", summary: "梧桐山是深圳最高峰，从都市边缘快速抬升，可远眺山海与城市天际线。", highlights: ["鹏城第一峰", "山海城同框", "毛棉杜鹃"], recommendation: 89 },
  { id: "helanshan", name: "贺兰山", province: "宁夏回族自治区", city: "银川市", county: "西夏区", lat: 38.75, lng: 105.93, altitude: 3556, types: ["山地荒漠", "文化名山", "岩画"], difficulty: "中等", route: "贺兰山岩画入口 - 沟谷观景线", distance: 7.2, climb: 360, duration: "3-4小时", summary: "贺兰山是我国季风区与非季风区的重要地理分界，山前岩画记录了跨越漫长年代的人类活动。", highlights: ["贺兰山岩画", "山地荒漠", "生态屏障"], recommendation: 90 },
  { id: "tianmenshan", name: "天门山", province: "湖南省", city: "张家界市", county: "永定区", lat: 29.05, lng: 110.48, altitude: 1518, types: ["喀斯特地貌", "城市周边山", "文化名山"], difficulty: "轻松", route: "索道上站 - 玻璃栈道 - 天门洞", distance: 7.5, climb: 280, duration: "4-5小时", summary: "天门山以天门洞、台地绝壁与城市近郊的巨大高差形成强烈景观体验。", highlights: ["天门洞", "绝壁栈道", "云海"], recommendation: 92 },
];

export const expandedMountains = seeds.map(makeMountain);
