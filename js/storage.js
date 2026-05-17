// 本地存储管理

const STORAGE_KEYS = {
    BOOKMARKS: 'nav_bookmarks',
    STOCKS: 'nav_stocks',
    EVENTS: 'nav_events',
    AI_SETTINGS: 'nav_ai_settings',
    AI_HISTORY: 'nav_ai_history',
    CARD_LAYOUT: 'nav_card_layout',
    THEME: 'nav_theme',
    MUSIC_CONFIG: 'nav_music_config',
    MUSIC_STATE: 'nav_music_state'
};

// 存储管理对象
const Storage = {
    // 设置数据
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('存储失败:', error);
            return false;
        }
    },

    // 获取数据
    get(key, defaultValue = null) {
        try {
            const value = localStorage.getItem(key);
            return value ? JSON.parse(value) : defaultValue;
        } catch (error) {
            console.error('读取失败:', error);
            return defaultValue;
        }
    },

    // 删除数据
    remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('删除失败:', error);
            return false;
        }
    },

    // 清空所有数据
    clear() {
        try {
            localStorage.clear();
            return true;
        } catch (error) {
            console.error('清空失败:', error);
            return false;
        }
    }
};

// 书签管理
const BookmarkManager = {
    getAll() {
        return Storage.get(STORAGE_KEYS.BOOKMARKS, this.getDefaultBookmarks());
    },

    setAll(bookmarks) {
        return Storage.set(STORAGE_KEYS.BOOKMARKS, bookmarks);
    },

    getDefaultBookmarks() {
        return [
            {
                category: '名站导航',
                links: [
                    { name: '百度', url: 'http://www.baidu.com/' },
                    { name: '淘宝', url: 'http://www.taobao.com/' },
                    { name: '京东', url: 'http://www.jd.com/' },
                    { name: '阿里巴巴', url: 'http://www.1688.com/' },
                    { name: '百度日历', url: 'https://www.baidu.com/s?ie=utf-8&f=8&rsv_bp=1&ch=&tn=baiduerr&bar=&wd=日历' },
                    { name: '哔哩哔哩', url: 'https://www.bilibili.com/' },
                    { name: '微博', url: 'https://weibo.com/' },
                    { name: 'txyzai', url: 'https://app.txyz.ai/' },
                    { name: 'AI导航', url: 'https://ai-bot.cn/' }
                ]
            },
            {
                category: '内部网站',
                links: [
                    { name: 'GitHub', url: 'https://github.com/' },
                    { name: 'Gitee', url: 'https://gitee.com/' },
                    { name: 'Stack Overflow', url: 'https://stackoverflow.com/' },
                    { name: 'MDN Web Docs', url: 'https://developer.mozilla.org/' },
                    { name: 'W3Schools', url: 'https://www.w3schools.com/' },
                    { name: 'CodePen', url: 'https://codepen.io/' },
                    { name: 'JSFiddle', url: 'https://jsfiddle.net/' },
                    { name: 'Vercel', url: 'https://vercel.com/' }
                ]
            },
            {
                category: 'AI智能',
                links: [
                    { name: 'kimi', url: 'https://kimi.moonshot.cn/' },
                    { name: '文心一言', url: 'https://yiyan.baidu.com' },
                    { name: 'deepseek', url: 'https://chat.deepseek.com/' },
                    { name: '即梦AI', url: 'https://jimeng.jianying.com/ai-tool/generate' },
                    { name: '通义千问', url: 'https://www.tongyi.com' },
                    { name: '智谱', url: 'https://chatglm.cn/' },
                    { name: 'OpenAI', url: 'https://openai.com/' },
                    { name: '豆包', url: 'https://www.doubao.com/chat/?channel=dkR31' },
                    { name: 'MiniMaxi2', url: 'https://agent.minimaxi.com/' }
                ]
            },
            {
                category: '导航Navigation',
                links: [
                    { name: '稀奇古怪', url: 'http://www.toolnb.com/' },
                    { name: '大数据导航', url: 'http://hao.199it.com/' },
                    { name: '小呆导航', url: 'https://www.webjike.com/index.html' },
                    { name: '小众技术', url: 'https://www.xiaozhongjishu.com/' },
                    { name: '云铺子', url: 'http://www.yunpz.net/' },
                    { name: '大盘云图', url: 'https://summary.jrj.com.cn/dataCenter/dpyt/' },
                    { name: '股票详情', url: 'https://gushitong.baidu.com/' }
                ]
            },
            {
                category: '学习Study',
                links: [
                    { name: '百度翻译', url: 'https://fanyi.baidu.com/' },
                    { name: 'Deepl翻译', url: 'https://www.deepl.com/' },
                    { name: '有道翻译', url: 'http://fanyi.youdao.com/' },
                    { name: '微信读书', url: 'https://weread.qq.com/' },
                    { name: '科研导航', url: 'https://paper2x.noedgeai.com/' },
                    { name: '智能翻译', url: 'https://doc2x.noedgeai.com/' },
                    { name: 'Zlibrary', url: 'https://www.tboxn.com/sites/320.html' }
                ]
            },
            {
                category: '工作工具',
                links: [
                    { name: 'mba智库', url: 'https://www.mbalib.com/' },
                    { name: '世界经纪人', url: 'http://www.ceconlinebbs.com/' },
                    { name: '栖息谷', url: 'http://bbs.21manager.com.cn/' },
                    { name: '前瞻网', url: 'https://www.qianzhan.com/' },
                    { name: '中国广告', url: 'http://www.cnad.com/' },
                    { name: '蜂鸟摄影', url: 'http://www.fengniao.com/' },
                    { name: 'CSDN', url: 'https://www.csdn.net/' },
                    { name: '世界经纪人', url: 'https://www.ceconline.com/' },
                    { name: '文字对比', url: 'https://comparison.100xgj.com/' }
                ]
            },
            {
                category: '健身Fitness',
                links: [
                    { name: 'motion', url: '../file/xx.mp4' },
                    { name: '运动', url: 'https://space.bilibili.com/' }
                ]
            },
            {
                category: '电商Shopping',
                links: [
                    { name: '抖店学习', url: 'https://school.jinritemai.com/doudian/web' },
                    { name: '巨量云图', url: 'https://yuntu.oceanengine.com' },
                    { name: '巨量千川', url: 'https://qianchuan.jinritemai.com' },
                    { name: '禅妈妈', url: 'http://www.chanmama.com' },
                    { name: '巨量算数', url: 'http://trendinsight.oceanengine.com' },
                    { name: '巨量学', url: 'https://school.oceanengine.com' },
                    { name: '巨量引擎', url: 'https://business.oceanengine.com/site/index' },
                    { name: '抖音导航', url: 'https://www.doukeplus.com/nav' }
                ]
            },
            {
                category: '其他Other',
                links: [
                    { name: '企业邮箱', url: 'https://mail.google.com/' },
                    { name: '在线工具', url: 'https://tool.lu/' },
                    { name: '测网速', url: 'https://speedtest.net/' },
                    { name: '计时', url: 'pages/timing.html' },
                    { name: '时间', url: 'pages/clock.html' },
                    { name: 'CPU天梯', url: 'https://cpu.bmcx.com/' },
                    { name: '每日管理', url: 'pages/plan.html' },
                    { name: '番茄时钟', url: 'https://pomofocus.io/' },
                    { name: '字体下载', url: 'https://zh.fonts2u.com/' }
                ]
            }
        ];
    }
};

// 股票管理
const StockManager = {
    getAll() {
        return Storage.get(STORAGE_KEYS.STOCKS, this.getDefaultStocks());
    },

    setAll(stocks) {
        return Storage.set(STORAGE_KEYS.STOCKS, stocks);
    },

    getDefaultStocks() {
        return [
            { code: '000001', name: '上证指数', market: 'cn' },
            { code: '399001', name: '深证成指', market: 'cn' }
        ];
    }
};

// 日程管理
const EventManager = {
    getAll() {
        return Storage.get(STORAGE_KEYS.EVENTS, []);
    },

    setAll(events) {
        return Storage.set(STORAGE_KEYS.EVENTS, events);
    },

    add(event) {
        const events = this.getAll();
        event.id = generateUUID();
        events.push(event);
        this.setAll(events);
        return event;
    },

    update(id, updates) {
        const events = this.getAll();
        const index = events.findIndex(e => e.id === id);
        if (index !== -1) {
            events[index] = { ...events[index], ...updates };
            this.setAll(events);
            return events[index];
        }
        return null;
    },

    remove(id) {
        const events = this.getAll().filter(e => e.id !== id);
        this.setAll(events);
    },

    getByDate(date) {
        return this.getAll().filter(e => e.date === date);
    }
};

// AI设置管理
const AISettingsManager = {
    get() {
        return Storage.get(STORAGE_KEYS.AI_SETTINGS, {
            apiKey: '',
            model: 'deepseek-chat',
            temperature: 0.7,
            systemPrompt: '你是一个有用的AI助手。'
        });
    },

    set(settings) {
        return Storage.set(STORAGE_KEYS.AI_SETTINGS, settings);
    }
};

// AI对话历史管理
const AIHistoryManager = {
    get() {
        return Storage.get(STORAGE_KEYS.AI_HISTORY, []);
    },

    set(history) {
        // 只保留最近50条对话
        const limitedHistory = history.slice(-50);
        return Storage.set(STORAGE_KEYS.AI_HISTORY, limitedHistory);
    },

    clear() {
        return Storage.remove(STORAGE_KEYS.AI_HISTORY);
    },

    add(message) {
        const history = this.get();
        history.push(message);
        this.set(history);
    }
};

// 卡片布局管理
const CardLayoutManager = {
    get() {
        return Storage.get(STORAGE_KEYS.CARD_LAYOUT, this.getDefaultLayout());
    },

    set(layout) {
        return Storage.set(STORAGE_KEYS.CARD_LAYOUT, layout);
    },

    getDefaultLayout() {
        return [
            'bookmarks',
            'weather',
            'news',
            'stocks',
            'calendar',
            'ai-chat'
        ];
    }
};

// 主题管理
const ThemeManager = {
    get() {
        return Storage.get(STORAGE_KEYS.THEME, 'light');
    },

    set(theme) {
        return Storage.set(STORAGE_KEYS.THEME, theme);
    },

    apply(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        this.set(theme);
    }
};

// 音乐配置管理
const MusicConfigManager = {
    get() {
        return Storage.get(STORAGE_KEYS.MUSIC_CONFIG, this.getDefaultConfig());
    },

    set(config) {
        return Storage.set(STORAGE_KEYS.MUSIC_CONFIG, config);
    },

    getDefaultConfig() {
        return {
            folderUrl: 'music/', // 音乐文件夹URL
            autoPlay: false,
            shuffleMode: true
        };
    }
};

// 音乐状态管理
const MusicStateManager = {
    get() {
        return Storage.get(STORAGE_KEYS.MUSIC_STATE, {});
    },

    set(state) {
        return Storage.set(STORAGE_KEYS.MUSIC_STATE, state);
    },

    clear() {
        return Storage.remove(STORAGE_KEYS.MUSIC_STATE);
    }
};

// 导出所有管理器
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        STORAGE_KEYS,
        BookmarkManager,
        StockManager,
        EventManager,
        AISettingsManager,
        AIHistoryManager,
        CardLayoutManager,
        ThemeManager,
        MusicConfigManager,
        MusicStateManager
    };
}
