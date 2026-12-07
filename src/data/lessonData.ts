export interface VocabItem {
  zh: string;
  py: string;
  key: string;
}

export type VocabCategory = 'restaurant' | 'c_food' | 'c_compare' | 'c_other';

export const VOCAB_CATEGORIES: Record<VocabCategory, VocabItem[]> = {
  restaurant: [
    { zh: '欢迎光临', py: 'huānyíng guānglín', key: 'welcome' },
    { zh: '贵', py: 'guì', key: 'expensive' },
    { zh: '几位', py: 'jǐ wèi', key: 'howmany' },
    { zh: '里面', py: 'lǐmiàn', key: 'inside' },
    { zh: '口味', py: 'kǒuwèi', key: 'taste' },
    { zh: '点菜', py: 'diǎn cài', key: 'orderfood' },
    { zh: '菜单', py: 'càidān', key: 'menu' },
    { zh: '结账', py: 'jiézhàng', key: 'paybill' },
    { zh: '打包', py: 'dǎbāo', key: 'takeaway' },
    { zh: '饭馆', py: 'fànguǎn', key: 'restaurant' },
    { zh: '菜名', py: 'càimíng', key: 'dishname' },
  ],
  c_food: [
    { zh: '辣', py: 'là', key: 'spicy' },
    { zh: '酸', py: 'suān', key: 'sour' },
    { zh: '甜', py: 'tián', key: 'sweet' },
    { zh: '苦', py: 'kǔ', key: 'bitter' },
    { zh: '咸', py: 'xián', key: 'salty' },
    { zh: '味道', py: 'wèidào', key: 'taste' },
    { zh: '肉', py: 'ròu', key: 'meat' },
    { zh: '鱼', py: 'yú', key: 'fish' },
    { zh: '茄子', py: 'qiézi', key: 'eggplant' },
    { zh: '米饭', py: 'mǐfàn', key: 'rice' },
    { zh: '啤酒', py: 'píjiǔ', key: 'beer' },
    { zh: '饿', py: 'è', key: 'hungry' },
    { zh: '饱', py: 'bǎo', key: 'full' },
    { zh: '马上', py: 'mǎshàng', key: 'soon' },
  ],
  c_compare: [
    { zh: '比', py: 'bǐ', key: 'compare' },
    { zh: '高', py: 'gāo', key: 'tall' },
    { zh: '冷', py: 'lěng', key: 'cold' },
    { zh: '昨天', py: 'zuótiān', key: 'yesterday' },
  ],
  c_other: [
    { zh: '本子', py: 'běnzi', key: 'notebook' },
    { zh: '椅子', py: 'yǐzi', key: 'chair' },
    { zh: '床', py: 'chuáng', key: 'bed' },
    { zh: '牛奶', py: 'niúnǎi', key: 'milk' },
    { zh: '冰激凌', py: 'bīngjīlíng', key: 'icecream' },
    { zh: '汤', py: 'tāng', key: 'soup' },
    { zh: '难', py: 'nán', key: 'difficult' },
    { zh: '面条', py: 'miàntiáo', key: 'noodles' },
    { zh: '条', py: 'tiáo', key: 'mw_long' },
    { zh: '会', py: 'huì', key: 'can_know' },
    { zh: '香', py: 'xiāng', key: 'fragrant' },
    { zh: '担心', py: 'dānxīn', key: 'worry' },
    { zh: '别', py: 'bié', key: 'dont' },
  ],
};

export const TASTES = [
  { zh: '辣', py: 'là', key: 'spicy' },
  { zh: '酸', py: 'suān', key: 'sour' },
  { zh: '甜', py: 'tián', key: 'sweet' },
  { zh: '苦', py: 'kǔ', key: 'bitter' },
  { zh: '咸', py: 'xián', key: 'salty' },
];

export const DISHES = [
  { zh: '糖醋鱼', py: 'tángcù yú', key: 'd1', noteKey: 'd_sugar' },
  { zh: '西红柿炒鸡蛋', py: 'xīhóngshì chǎo jīdàn', key: 'd2' },
  { zh: '鱼香茄子', py: 'yúxiāng qiézi', key: 'd3', noteKey: 'd_nofish' },
  { zh: '铁板牛肉', py: 'tiěbǎn niúròu', key: 'd4' },
  { zh: '炒土豆丝', py: 'chǎo tǔdòu sī', key: 'd5' },
];

export const YOU_YOU_ADJS = [
  { zh: '酸', py: 'suān', key: 'a_sour' },
  { zh: '甜', py: 'tián', key: 'a_sweet' },
  { zh: '辣', py: 'là', key: 'a_spicy' },
  { zh: '好吃', py: 'hǎochī', key: 'a_tasty' },
  { zh: '便宜', py: 'piányi', key: 'a_cheap' },
  { zh: '大', py: 'dà', key: 'a_big' },
  { zh: '漂亮', py: 'piàoliang', key: 'a_pretty' },
];

export const ORDER_ITEMS = [
  { zh: '啤酒', py: 'píjiǔ', key: 'o_beer', mwZh: '瓶', mwPy: 'píng', unitKey: 'u_bottle' },
  { zh: '米饭', py: 'mǐfàn', key: 'o_rice', mwZh: '碗', mwPy: 'wǎn', unitKey: 'u_bowl' },
  { zh: '面条', py: 'miàntiáo', key: 'o_noodles', mwZh: '碗', mwPy: 'wǎn', unitKey: 'u_bowl' },
  { zh: '包子', py: 'bāozi', key: 'o_bun', mwZh: '个', mwPy: 'ge', unitKey: '' },
];

export const ORDER_QTYS = [
  { zh: '一', py: 'yì', num: 1 },
  { zh: '两', py: 'liǎng', num: 2 },
  { zh: '三', py: 'sān', num: 3 },
];

export interface BiPair {
  labelKey: string;
  aZh: string;
  aPy: string;
  bZh: string;
  bPy: string;
  adjs: { zh: string; py: string; key: string }[];
}

export const BI_PAIRS: BiPair[] = [
  {
    labelKey: 'bi_pair1',
    aZh: '小王',
    aPy: 'Xiǎo Wáng',
    bZh: '小张',
    bPy: 'Xiǎo Zhāng',
    adjs: [{ zh: '高', py: 'gāo', key: 'a_tall' }],
  },
  {
    labelKey: 'bi_pair2',
    aZh: '今天',
    aPy: 'Jīntiān',
    bZh: '昨天',
    bPy: 'zuótiān',
    adjs: [{ zh: '冷', py: 'lěng', key: 'a_cold' }],
  },
  {
    labelKey: 'bi_pair3',
    aZh: '这个菜',
    aPy: 'Zhège cài',
    bZh: '那个菜',
    bPy: 'nàge cài',
    adjs: [
      { zh: '好吃', py: 'hǎochī', key: 'a_tasty' },
      { zh: '辣', py: 'là', key: 'a_spicy' },
      { zh: '便宜', py: 'piányi', key: 'a_cheap' },
    ],
  },
  {
    labelKey: 'bi_pair4',
    aZh: '牛奶',
    aPy: 'Niúnǎi',
    bZh: '啤酒',
    bPy: 'píjiǔ',
    adjs: [
      { zh: '甜', py: 'tián', key: 'a_sweet' },
      { zh: '便宜', py: 'piányi', key: 'a_cheap' },
    ],
  },
];

export const DIALOGUE_LINES = [
  { who: '服务员', zh: '欢迎光临！您几位？', py: 'Huānyíng guānglín! Nín jǐ wèi?', key: 'dl1', right: false },
  { who: '客人', zh: '三个人。', py: 'Sān ge rén.', key: 'dl2', right: true },
  { who: '服务员', zh: '里面请！', py: 'Lǐmiàn qǐng!', key: 'dl3', right: false },
  { who: '杰夫', zh: '你们喜欢吃什么菜？', py: 'Nǐmen xǐhuan chī shénme cài?', key: 'dl4', right: true },
  { who: '安妮', zh: '我喜欢又酸又甜的。', py: 'Wǒ xǐhuan yòu suān yòu tián de.', key: 'dl5', right: false },
  { who: '丽莎', zh: '我喜欢辣的。', py: 'Wǒ xǐhuan là de.', key: 'dl6', right: true },
];

export const POTENTIAL_PAIRS = [
  {
    verb: '吃',
    comp: '完',
    posForm: '吃得完',
    negForm: '吃不完',
    posZh: '这些菜我吃得完。',
    posPy: 'Zhèxiē cài wǒ chī de wán.',
    posKey: 'pe1',
    negZh: '菜太多了，我吃不完。',
    negPy: 'Cài tài duō le, wǒ chī bu wán.',
    negKey: 'pe2',
  },
  {
    verb: '说',
    comp: '清楚',
    posForm: '说得清楚',
    negForm: '说不清楚',
    posZh: '我说得清楚吗？',
    posPy: 'Wǒ shuō de qīngchu ma?',
    posKey: 'pe3',
    negZh: '我说不清楚。',
    negPy: 'Wǒ shuō bu qīngchu.',
    negKey: 'pe4',
  },
  {
    verb: '看',
    comp: '懂',
    posForm: '看得懂',
    negForm: '看不懂',
    posZh: '这个汉字我看得懂。',
    posPy: 'Zhège Hànzì wǒ kàn de dǒng.',
    posKey: 'pe5',
    negZh: '这个问题太难了，我看不懂。',
    negPy: 'Zhège wèntí tài nán le, wǒ kàn bu dǒng.',
    negKey: 'pe6',
  },
];

export interface QuizQuestion {
  qKey: string;
  options: { text?: string; key?: string }[];
  answerIndex: number;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  { qKey: 'q1', options: [{ key: 'qa1' }, { key: 'yy1' }, { key: 'qa2' }], answerIndex: 1 },
  { qKey: 'q2', options: [{ key: 'what' }, { key: 'qa3' }, { key: 'etc_h' }], answerIndex: 2 },
  { qKey: 'q3', options: [{ text: '一瓶啤酒' }, { text: '来一瓶啤酒' }, { text: '一个啤酒' }], answerIndex: 1 },
  { qKey: 'q4', options: [{ key: 's_hungry' }, { key: 's_worry' }, { key: 's_full' }], answerIndex: 1 },
  { qKey: 'q5', options: [{ text: '糖醋鱼' }, { text: '铁板牛肉' }, { text: '鱼香茄子' }], answerIndex: 2 },
  { qKey: 'q6', options: [{ text: '饱' }, { text: '辣' }, { text: '酸' }], answerIndex: 0 },
  { qKey: 'q7', options: [{ text: '我喜欢唱歌。' }, { text: '我又会唱歌，又会跳舞。' }, { text: '我不喜欢跳舞。' }], answerIndex: 1 },
  { qKey: 'q8', options: [{ text: '吃得完' }, { text: '吃不完' }, { text: '吃得清楚' }], answerIndex: 1 },
  { qKey: 'q9', options: [{ text: '说得不清楚' }, { text: '说不清楚' }, { text: '不说得清楚' }], answerIndex: 1 },
  { qKey: 'q10', options: [{ key: 'qa7' }, { key: 'qa8' }, { key: 'qa9' }], answerIndex: 0 },
  { qKey: 'q11', options: [{ text: '小张没有小王高。' }, { text: '小张比小王不高。' }, { text: '小张没有比小王。' }], answerIndex: 0 },
  { qKey: 'q12', options: [{ text: '小王比小张高。' }, { text: '今天比昨天冷。' }, { text: '小张比小王不高。' }], answerIndex: 2 },
];

export const LANGUAGES = [
  { code: 'en', label: 'English (Nigeria 尼日利亚)' },
  { code: 'ar', label: 'العربية (Algeria 阿尔及利亚, Chad 乍得)' },
  { code: 'fr', label: 'Français (Chad 乍得, Algeria 阿尔及利亚)' },
  { code: 'ur', label: 'اردو (Pakistan 巴基斯坦)' },
  { code: 'km', label: 'ខ្មែរ (Cambodia 柬埔寨)' },
  { code: 'vi', label: 'Tiếng Việt (Vietnam 越南)' },
  { code: 'ru', label: 'Русский (Russia 俄罗斯)' },
  { code: 'ko', label: '한국어 (Korea 韩国)' },
  { code: 'lo', label: 'ລາວ (Laos 老挝)' },
] as const;
