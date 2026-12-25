/**
 * Studio Content Data
 * 
 * This file contains all content items for the Studio monitor tower.
 * Each item will be displayed on a monitor in the tower.
 * 
 * Platforms: 'demo' (TV), 'case' and 'article' (monitor), 'douyin' (phone), ...
 */

export const PLATFORM_CONFIG = {
    demo: {
        color: '#8FC4EC',
        accentColor: '#4B5D78',
        icon: '▶',
        label: 'Demo',
        shape: 'tv',
    },
    film: {
        color: '#F2705C',
        accentColor: '#4B5D78',
        icon: '▶',
        label: '短片',
        shape: 'tv',
    },
    case: {
        color: '#B9A7E6',
        accentColor: '#4B5D78',
        icon: '✓',
        label: '案例',
        shape: 'monitor',
    },
    article: {
        color: '#FFD35C',
        accentColor: '#4B5D78',
        icon: '¶',
        label: '文章',
        shape: 'monitor',
    },
    youtube: {
        color: '#FF0000',
        accentColor: '#cc0000',
        icon: '▶',
        label: 'YouTube',
        shape: 'tv', // Wide CRT style
    },
    blog: {
        color: '#4A90D9',
        accentColor: '#2d6cb5',
        icon: '📝',
        label: 'Blog',
        shape: 'monitor', // Thin desktop monitor
    },
    tiktok: {
        color: '#00F2EA',
        accentColor: '#FF0050',
        icon: '🎵',
        label: 'TikTok',
        shape: 'phone', // Vertical phone
    },
    douyin: {
        color: '#00F2EA',
        accentColor: '#FF0050',
        icon: '♪',
        label: '抖音',
        shape: 'phone',
    },
    instagram: {
        color: '#E1306C',
        accentColor: '#C13584',
        icon: '📷',
        label: 'Instagram',
        shape: 'phone',
    },
    x: {
        color: '#000000',
        accentColor: '#14171A',
        icon: '𝕏',
        label: 'X (Twitter)',
        shape: 'monitor',
    },
    linkedin: {
        color: '#0077B5',
        accentColor: '#005E93',
        icon: 'in',
        label: 'LinkedIn',
        shape: 'monitor',
    },
    codrops: {
        color: '#0099FF',
        accentColor: '#0077CC',
        icon: '💧',
        label: 'Codrops',
        shape: 'monitor',
    },
};

// 工作室展位。只放真实内容；还没做好的留空壳：url 写 null，status 写「即将放上」。
// 有了视频或文章，把空壳的 title / description / url 换掉即可，screen 对应 public/textures/studio/<screen>.webp。
// 视频放在 public/media，写 video 和 poster 后点开卡片就能直接播放。
const media = (name) => `${import.meta.env.BASE_URL}media/${name}`;
const RAW_CONTENT_DATA = [
    // ============ 视频 ============
    {
        id: 'video-recall',
        platform: 'demo',
        title: 'Recall · 演示视频',
        description: '看 Recall 怎么从决策记录里找回当初的理由。',
        video: media('recall-demo.mp4'),
        poster: media('recall-demo.webp'),
        url: 'https://www.agensi.io/skills/recall-search-your-project-decision-log',
        screen: 'screen_recall_video',
        status: '演示视频 · 已在 Agensi 上架',
        action: '去 Agensi 看看 ↗',
    },
    {
        id: 'film-paradise',
        platform: 'film',
        title: '乐园 · 天空放映社',
        description: '像素风短片，配乐原创。两个小伙伴从放映机出发，跳过海上小岛和蘑菇镇，最后坐上夜里的摩天轮。',
        video: media('paradise.mp4'),
        poster: media('paradise.webp'),
        url: null,
        screen: 'screen_paradise',
        status: '叙镜出品 · 3 分 04 秒',
    },

    // ============ 可以直接试用的 demo ============
    {
        id: 'demo-recall',
        platform: 'demo',
        title: 'Recall · 决策召回',
        description: '在线试用版，已放入示例决策。写下你正面临的选择，看它找回哪些旧决定。',
        url: `${import.meta.env.BASE_URL}demos/recall/`,
        screen: 'screen_recall',
        status: '在线试用',
        action: '打开 Demo ↗',
    },
    {
        id: 'demo-flowboard',
        platform: 'demo',
        title: 'FlowBoard · 协作白板',
        description: '无限画布、便签、连线和画笔，打开就能画。内容只存在你的浏览器里。',
        url: 'https://edgarzwj.github.io/flowboard/',
        screen: 'screen_flowboard',
        status: '在线试用',
        action: '打开 Demo ↗',
    },
    {
        id: 'demo-ledger',
        platform: 'demo',
        title: '打工人小账本',
        description: '记账、固定支出和真实时薪都在一页里。先看示例数据，再换成你自己的。',
        url: `${import.meta.env.BASE_URL}demos/ledger/`,
        screen: 'screen_ledger',
        status: '在线试用',
        action: '打开 Demo ↗',
    },

    // ============ 准备在 Agensi 上架的手册：公开案例 ============
    {
        id: 'case-ppt',
        platform: 'case',
        title: '同一份周报，为什么两个人先看不同的网点？',
        description: '有章 PPT 美化手册的公开案例：查积压看比例，派工单看数量，页面重点随读者的任务改变。',
        url: 'https://github.com/Edgarzwj/Edgarzwj/tree/main/showcase/ppt-beauty-handbook',
        screen: 'screen_ppt',
        status: '有章 PPT 美化手册 · 计划在 Agensi 上架',
        action: '看案例 ↗',
    },
    {
        id: 'case-design',
        platform: 'case',
        title: '重试一个失败的文件，另外两份还能用吗？',
        description: '产品设计手册的公开案例：重试按钮放在哪里，决定了已经完成的文件会不会被一起打回。',
        url: 'https://github.com/Edgarzwj/Edgarzwj/tree/main/showcase/product-design-gallery',
        screen: 'screen_design',
        status: '产品设计手册 · 计划在 Agensi 上架',
        action: '看案例 ↗',
    },
    {
        id: 'agensi-recall',
        platform: 'case',
        title: 'Recall 已在 Agensi 上架',
        description: '让你的 AI 助手查出项目决策当初的理由，并补记后来的结果。',
        url: 'https://www.agensi.io/skills/recall-search-your-project-decision-log',
        screen: 'screen_recall',
        status: 'Agensi',
        action: '去 Agensi 看看 ↗',
    },

    // ============ 空壳：等真实内容 ============
    {
        id: 'slot-article',
        platform: 'article',
        title: '文章',
        description: '这个位置留给项目文章和制作笔记。',
        url: null,
        screen: 'screen_post',
        status: '即将放上',
    },

    // ============ 抖音 ============
    {
        id: 'dy-001',
        platform: 'douyin',
        title: '我的抖音 · Edgarzmore',
        description: '在抖音搜索 Edgarzmore，就能找到我。',
        url: 'https://www.douyin.com/search/Edgarzmore',
        screen: 'screen_reel',
        status: '抖音',
    },
];

export const CONTENT_DATA = RAW_CONTENT_DATA.map((item) => ({
    ...item,
    frontTexture: `/textures/studio/${item.screen}.webp`,
    paintedFrontTexture: `/textures/studio/${item.screen}_painted.webp`,
}));

// Helper to get content by platform
export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

// Get latest content (for "On Air" indicator)
export const getLatestContent = () => {
    return [...CONTENT_DATA].sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0))[0];
};
