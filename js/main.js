// 主页面逻辑

// 全局 AbortController，用于取消所有fetch请求
let globalAbortController = null;

// 初始化 - 按优先级分阶段加载
document.addEventListener('DOMContentLoaded', () => {
    // 创建新的 AbortController
    globalAbortController = new AbortController();
    
    // 第一阶段：核心功能（立即加载）
    initDateTime();
    initSearch();
    initBookmarks();
    
    // 第二阶段：次要功能（延迟100ms加载，不阻塞首屏）
    setTimeout(() => {
        initWeather();
        initStocks();
        initNews();
        initBackToTop();
        initMusic();
    }, 100);
    
    // 初始化移动端汉堡菜单
    initMobileMenu();
});

// 页面卸载时清理所有定时器
window.addEventListener('beforeunload', () => {
    // 取消所有正在进行的fetch请求
    if (globalAbortController) {
        globalAbortController.abort();
        globalAbortController = null;
    }
    
    // 清理时间更新定时器
    if (dateTimeInterval) {
        clearInterval(dateTimeInterval);
        dateTimeInterval = null;
    }
    
    // 清理搜索相关定时器
    if (searchTimeout) {
        clearTimeout(searchTimeout);
        searchTimeout = null;
    }
    
    if (engineDropdownTimeout) {
        clearTimeout(engineDropdownTimeout);
        engineDropdownTimeout = null;
    }
    
    // 清理音乐点击定时器
    if (clickTimer) {
        clearTimeout(clickTimer);
        clickTimer = null;
    }
    
    // 清理音乐播放器资源
    if (musicPlayer) {
        musicPlayer.destroy();
        musicPlayer = null;
    }
    
    // 关闭广播通道
    if (broadcastChannel) {
        broadcastChannel.close();
        broadcastChannel = null;
    }
});

// 初始化日期时间显示
let dateTimeInterval = null;

function initDateTime() {
    // 清除旧的定时器，防止内存泄漏
    if (dateTimeInterval) {
        clearInterval(dateTimeInterval);
    }
    
    updateDateTime();
    dateTimeInterval = setInterval(updateDateTime, 1000);
}

function updateDateTime() {
    const now = new Date();
    const datetimeEl = document.getElementById('datetime');
    if (datetimeEl) {
        datetimeEl.textContent = formatDateTime(now);
    }
}

// 搜索功能
let currentEngine = {
    name: 'baidu',
    url: 'https://www.baidu.com/s?wd={query}'
};

let searchTimeout = null; // 搜索建议防抖定时器
let engineDropdownTimeout = null; // 下拉面板延迟定时器

// 搜索引擎logo映射（使用本地图标）
const engineLogos = {
    baidu: 'assets/icons/baidu.ico',
    google: 'assets/icons/google.svg',
    bing: 'assets/icons/bing.ico',
    haosou: 'assets/icons/haosou.ico',
    sogou: 'assets/icons/sogou.ico',
    taobao: 'assets/icons/taobao.ico',
    fsou: 'assets/icons/fsou.svg'
};

// 更新放大镜图标
function updateSearchIcon(engineName) {
    const searchIcon = document.querySelector('.search-icon');
    if (!searchIcon) return;
    
    // 清理旧的事件监听器和图片，防止内存泄漏
    const oldImg = searchIcon.querySelector('img');
    if (oldImg) {
        oldImg.onload = null;
        oldImg.onerror = null;
        oldImg.remove();
    }
    
    const logoUrl = engineLogos[engineName];
    if (logoUrl) {
        // 先显示默认图标，避免空白
        searchIcon.textContent = '🔍';
        
        // 创建图片元素
        const img = document.createElement('img');
        img.src = logoUrl;
        img.alt = engineName;
        img.style.width = '20px';
        img.style.height = '20px';
        img.style.display = 'none'; // 初始隐藏
        
        // 图片加载成功：替换为引擎图标
        img.onload = function() {
            searchIcon.innerHTML = '';
            img.style.display = 'block';
            searchIcon.appendChild(img);
        };
        
        // 图片加载失败：保持默认搜索图标（已经是🔍）
        img.onerror = function() {
            console.warn(`搜索引擎 ${engineName} 的图标加载失败，使用默认图标`);
            // 不需要做任何事，因为已经显示了🔍
        };
        
        // 添加图片到容器（开始加载）
        searchIcon.appendChild(img);
    } else {
        // 如果没有配置logo，显示默认搜索图标
        searchIcon.textContent = '🔍';
    }
}

function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchContainer = document.getElementById('searchContainer');
    const searchSuggestions = document.getElementById('searchSuggestions');
    const engineDropdown = document.getElementById('engineDropdown');
    const searchIcon = document.querySelector('.search-icon');
    
    if (searchInput) {
        // 回车搜索
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
                hideSuggestions();
            }
        });
        
        // 输入时实时显示搜索建议
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim();
            
            // 清除之前的定时器
            if (searchTimeout) {
                clearTimeout(searchTimeout);
            }
            
            if (query.length === 0) {
                hideSuggestions();
                return;
            }
            
            // 防抖:300ms后执行搜索建议获取
            searchTimeout = setTimeout(() => {
                fetchSearchSuggestions(query);
            }, 300);
        });
        
        // 点击外部关闭搜索建议
        document.addEventListener('click', (e) => {
            if (!searchContainer.contains(e.target)) {
                hideSuggestions();
            }
        });
    }
    
    // 初始化搜索引擎选择下拉面板(仅悬停放大镜图标时显示)
    if (searchIcon && engineDropdown) {
        // 鼠标进入放大镜图标
        searchIcon.addEventListener('mouseenter', () => {
            clearTimeout(engineDropdownTimeout);
            engineDropdown.classList.add('show');
        });
        
        // 鼠标离开放大镜图标
        searchIcon.addEventListener('mouseleave', () => {
            // 延迟隐藏，给用户时间移动到下拉面板
            engineDropdownTimeout = setTimeout(() => {
                // 检查鼠标是否在下拉面板上
                if (!engineDropdown.matches(':hover')) {
                    engineDropdown.classList.remove('show');
                }
            }, 200);
        });
        
        // 鼠标离开下拉面板时隐藏
        engineDropdown.addEventListener('mouseleave', () => {
            engineDropdown.classList.remove('show');
        });
    }
    
    // 初始化搜索引擎选择
    initEngineSelector();
}

// 初始化搜索引擎选择器
function initEngineSelector() {
    const engineList = document.getElementById('engineList');
    if (!engineList) return;
    
    // 从 localStorage 读取上次选择的搜索引擎
    const savedEngine = localStorage.getItem('searchEngine');
    if (savedEngine) {
        const engineOption = engineList.querySelector(`[data-engine="${savedEngine}"]`);
        if (engineOption) {
            currentEngine = {
                name: savedEngine,
                url: engineOption.dataset.url
            };
            engineList.querySelector('.engine-option.active')?.classList.remove('active');
            engineOption.classList.add('active');
        }
    }
    
    // 初始化放大镜图标
    updateSearchIcon(currentEngine.name);
    
    // 点击选择搜索引擎
    engineList.addEventListener('click', (e) => {
        const engineOption = e.target.closest('.engine-option');
        if (!engineOption) return;
        
        // 更新active状态
        engineList.querySelectorAll('.engine-option').forEach(item => {
            item.classList.remove('active');
        });
        engineOption.classList.add('active');
        
        // 更新当前搜索引擎
        currentEngine = {
            name: engineOption.dataset.engine,
            url: engineOption.dataset.url
        };
        
        // 保存到 localStorage
        localStorage.setItem('searchEngine', currentEngine.name);
        
        // 更新放大镜图标
        updateSearchIcon(currentEngine.name);
        
        console.log(`搜索引擎已切换至: ${currentEngine.name}`);
    });
}

// 获取搜索建议(使用百度Sug API)
async function fetchSearchSuggestions(query) {
    const suggestionsList = document.getElementById('suggestionsList');
    const searchSuggestions = document.getElementById('searchSuggestions');
    
    if (!suggestionsList || !searchSuggestions) return;
    
    try {
        // 使用百度联想词API(支持JSONP)
        const script = document.createElement('script');
        const callbackName = `bdSug_${Date.now()}`;
        
        window[callbackName] = function(data) {
            if (data && data.s && data.s.length > 0) {
                displaySuggestions(data.s, query, suggestionsList);
                searchSuggestions.style.display = 'block';
            } else {
                hideSuggestions();
            }
            // 清理
            delete window[callbackName];
            script.remove();
        };
        
        script.src = `https://suggestion.baidu.com/su?wd=${encodeURIComponent(query)}&cb=${callbackName}`;
        document.body.appendChild(script);
        
        // 设置超时
        setTimeout(() => {
            if (window[callbackName]) {
                delete window[callbackName];
                script.remove();
                hideSuggestions();
            }
        }, 3000);
        
    } catch (error) {
        console.error('获取搜索建议失败:', error);
        hideSuggestions();
    }
}

// 显示搜索建议
function displaySuggestions(suggestions, query, container) {
    if (!suggestions || suggestions.length === 0) {
        hideSuggestions();
        return;
    }
    
    // 高亮匹配的文字
    const highlightText = (text, keyword) => {
        const regex = new RegExp(`(${keyword})`, 'gi');
        return text.replace(regex, '<em>$1</em>');
    };
    
    container.innerHTML = suggestions.slice(0, 10).map(suggestion => 
        `<div class="suggestion-item" onclick="selectSuggestion('${suggestion}')">
            <span class="icon">🔍</span>
            <span class="text">${highlightText(suggestion, query)}</span>
        </div>`
    ).join('');
}

// 选择搜索建议
function selectSuggestion(text) {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.value = text;
        performSearch();
        hideSuggestions();
    }
}

// 隐藏搜索建议
function hideSuggestions() {
    const searchSuggestions = document.getElementById('searchSuggestions');
    if (searchSuggestions) {
        searchSuggestions.style.display = 'none';
    }
}

function performSearch() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.trim();
    if (query) {
        // 使用当前选择的搜索引擎
        const searchUrl = currentEngine.url.replace('{query}', encodeURIComponent(query));
        window.open(searchUrl, '_blank');
    }
}

// 初始化书签
function initBookmarks() {
    const bookmarks = BookmarkManager.getAll();
    renderBookmarks(bookmarks);
}

function renderBookmarks(bookmarks) {
    const cardGrid = document.getElementById('cardGrid');
    
    bookmarks.forEach((category, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.dataset.category = index;
        
        const linksHtml = category.links.map(link => 
            `<a href="${link.url}" class="link-item" target="_blank" rel="noopener">${link.name}</a>`
        ).join('');
        
        card.innerHTML = `
            <div class="card-header">
                <div class="card-title">${category.category}</div>
                <div class="card-actions">
                    <button class="icon-btn" onclick="editCategory(${index})" title="编辑">️</button>
                </div>
            </div>
            <div class="link-grid">
                ${linksHtml}
            </div>
        `;
        
        cardGrid.appendChild(card);
    });
}

function editCategory(index) {
    const bookmarks = BookmarkManager.getAll();
    const category = bookmarks[index];
    const newLinks = prompt('请输入新的链接(每行一个,格式:名称|URL):', 
        category.links.map(l => `${l.name}|${l.url}`).join('\n'));
    
    if (newLinks !== null) {
        const links = newLinks.split('\n')
            .filter(line => line.trim())
            .map(line => {
                const [name, url] = line.split('|').map(s => s.trim());
                return { name, url: url || '#' };
            });
        
        if (links.length > 0) {
            bookmarks[index].links = links;
            BookmarkManager.setAll(bookmarks);
            location.reload();
        }
    }
}

// 天气功能 - 实时获取，不缓存
async function initWeather() {
    try {
        console.log('🔄 获取实时天气数据...');
        
        // 通过IP获取位置信息
        const locationInfo = await getLocationByIP();
        
        if (locationInfo) {
            // 获取天气数据
            await fetchWeatherByLocation(
                locationInfo.lat, 
                locationInfo.lon, 
                locationInfo.city
            );
        } else {
            // 获取失败时使用默认位置(北京)
            await fetchWeatherByLocation(39.9, 116.4, '北京');
        }
    } catch (error) {
        console.error('获取天气失败:', error);
        document.getElementById('weatherInfo').textContent = '天气数据加载失败';
    }
}

// 通过IP获取位置信息
async function getLocationByIP() {
    // 免费的IP定位API,均支持CORS
    // 优先使用IPv4地址
    // 根据实际测试，ipinfo.io 对西藏地区更准确
    const ipApis = [
        {
            name: 'ipinfo.io (IPv4)',
            url: 'https://ipinfo.io/json/?token=',
            parse: (data) => {
                if (!data.loc) return null;
                const [lat, lon] = data.loc.split(',');
                
                // 优化城市名称处理
                let cityName = data.city || '';
                const region = data.region || '';
                
                // 对于西藏等特殊情况，如果城市名是乱码或区县级别，使用区域名
                if (region === 'Tibet' || region === 'Xizang') {
                    // 西藏地区：优先显示地级市，而非区县
                    // ipinfo.io 的 city 字段经常返回 "Chéngguän QÅ«" (城关区) 这样的乱码
                    // 我们根据坐标判断大致位置
                    const latNum = parseFloat(lat);
                    const lonNum = parseFloat(lon);
                    
                    // 林芝地区坐标范围：约 28°-30°N, 93°-96°E
                    if (latNum >= 28 && latNum <= 30 && lonNum >= 93 && lonNum <= 96) {
                        cityName = 'Nyingchi'; // 林芝
                    } else if (latNum >= 29 && latNum <= 30 && lonNum >= 91 && lonNum <= 92) {
                        cityName = 'Lhasa'; // 拉萨
                    } else {
                        cityName = region; // 其他情况使用区域名
                    }
                }
                
                return {
                    lat: parseFloat(lat),
                    lon: parseFloat(lon),
                    city: cityName,
                    region: region,
                    country: data.country
                };
            }
        },
        {
            name: 'ip-api.com (IPv4)',
            url: 'http://ip-api.com/json/',
            parse: (data) => {
                if (data.status !== 'success') return null;
                return {
                    lat: data.lat,
                    lon: data.lon,
                    city: data.city || '当前位置',
                    region: data.regionName,
                    country: data.country
                };
            }
        }
    ];
    
    for (const api of ipApis) {
        try {
            console.log(`尝试使用 ${api.name} 获取位置...`);
            const response = await fetch(api.url, {
                method: 'GET',
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (!response.ok) {
                console.warn(`${api.name} 返回错误状态: ${response.status}`);
                continue;
            }
            
            const data = await response.json();
            
            const location = api.parse(data);
            if (location && location.lat && location.lon) {
                console.log(`成功通过 ${api.name} 获取位置:`, location);
                return location;
            }
        } catch (error) {
            console.warn(`${api.name} 失败:`, error.message);
            continue;
        }
    }
    
    console.error('所有IP定位服务均失败');
    return null;
}

// 根据经纬度获取天气 - 实时获取，不使用缓存
async function fetchWeatherByLocation(lat, lon, cityName) {
    try {
        console.log(`正在获取天气数据: ${cityName} (${lat}, ${lon})`);
        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`
        );
        
        if (!response.ok) {
            throw new Error(`天气API返回错误: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('✅ 天气数据获取成功');
        
        updateWeatherUI(data, cityName);
    } catch (error) {
        console.error('获取天气数据失败:', error);
        document.getElementById('weatherInfo').textContent = '天气数据加载失败';
    }
}

// 城市名称英中映射表
const cityTranslationMap = {
    // 西藏地区
    'Lhasa': '拉萨',
    'Nyingchi': '林芝',
    'Shigatse': '日喀则',
    'Chamdo': '昌都',
    'Nagqu': '那曲',
    'Shannan': '山南',
    'Ngari': '阿里',
    'Tibet': '西藏',
    
    // 常见乱码处理 (UTF-8编码问题)
    'Chéngguän QÅ«': '城关区',
    'Chengguan': '城关区',
    
    // 主要城市
    'Beijing': '北京',
    'Shanghai': '上海',
    'Guangzhou': '广州',
    'Shenzhen': '深圳',
    'Chengdu': '成都',
    'Chongqing': '重庆',
    'Wuhan': '武汉',
    'Hangzhou': '杭州',
    'Nanjing': '南京',
    'Tianjin': '天津',
    'Xi\'an': '西安',
    'Kunming': '昆明',
    'Lanzhou': '兰州',
    'Xining': '西宁',
    'Urumqi': '乌鲁木齐'
};

// 翻译城市名称
function translateCityName(englishName) {
    if (!englishName) return '当前位置';
    
    // 先尝试直接映射
    if (cityTranslationMap[englishName]) {
        return cityTranslationMap[englishName];
    }
    
    // 处理乱码：检测是否包含特殊字符
    if (/[^\x00-\x7F]/.test(englishName)) {
        console.warn('检测到乱码城市名:', englishName);
        // 如果是乱码，返回区域信息或默认值
        return null;
    }
    
    return englishName;
}

function updateWeatherUI(data, cityName = '北京') {
    const daily = data.daily;
    
    // 翻译城市名称
    let displayCityName = translateCityName(cityName);
    
    // 如果翻译失败（返回null），使用默认值或区域信息
    if (!displayCityName) {
        console.warn('城市名翻译失败，使用默认值');
        displayCityName = '当前位置';
    }
    
    // 更新顶部天气信息
    const weatherInfo = document.getElementById('weatherInfo');
    const minTemp = Math.round(daily.temperature_2m_min[0]);
    const maxTemp = Math.round(daily.temperature_2m_max[0]);
    weatherInfo.textContent = `${displayCityName} ${minTemp}~${maxTemp}°C`;
    
    // 天气代码映射 (Open-Meteo WMO Weather interpretation codes)
    const weatherCodes = {
        0: { desc: '晴天', icon: '☀️' },
        1: { desc: '主要晴朗', icon: '🌤️' },
        2: { desc: '多云', icon: '⛅' },
        3: { desc: '阴天', icon: '☁️' },
        45: { desc: '雾', icon: '🌫️' },
        48: { desc: '雾凇', icon: '🌫️' },
        51: { desc: '小毛毛雨', icon: '🌦️' },
        53: { desc: '中毛毛雨', icon: '🌦️' },
        55: { desc: '大毛毛雨', icon: '🌧️' },
        61: { desc: '小雨', icon: '🌧️' },
        63: { desc: '中雨', icon: '🌧️' },
        65: { desc: '大雨', icon: '🌧️' },
        71: { desc: '小雪', icon: '🌨️' },
        73: { desc: '中雪', icon: '🌨️' },
        75: { desc: '大雪', icon: '❄️' },
        77: { desc: '雪粒', icon: '🌨️' },
        80: { desc: '小阵雨', icon: '🌦️' },
        81: { desc: '中阵雨', icon: '🌧️' },
        82: { desc: '大阵雨', icon: '⛈️' },
        85: { desc: '小阵雪', icon: '🌨️' },
        86: { desc: '大阵雪', icon: '❄️' },
        95: { desc: '雷暴', icon: '⛈️' },
        96: { desc: '雷暴伴小冰雹', icon: '️' },
        99: { desc: '雷暴伴大冰雹', icon: '⛈️' }
    };
    
    const weather = weatherCodes[data.current.weather_code] || { desc: '未知', icon: '❓' };
    
    // 生成7天天气预报HTML
    const forecastHtml = daily.time.slice(0, 7).map((date, i) => {
        const dayOfWeek = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][new Date(date).getDay()];
        const minT = Math.round(daily.temperature_2m_min[i]);
        const maxT = Math.round(daily.temperature_2m_max[i]);
        const w = weatherCodes[daily.weather_code[i]] || { icon: '' };
        
        return `
            <div class="forecast-item">
                <div class="forecast-day">${dayOfWeek}</div>
                <div class="forecast-icon">${w.icon}</div>
                <div class="forecast-temp">${minT}~${maxT}°</div>
            </div>
        `;
    }).join('');
    
    // 更新下拉面板内容
    const dropdownContent = document.getElementById('weatherDropdownContent');
    if (dropdownContent) {
        dropdownContent.innerHTML = `
            <div class="weather-card">
                <div class="weather-main">
                    <div class="weather-icon">${weather.icon}</div>
                    <div>
                        <div class="weather-temp">${Math.round(data.current.temperature_2m)}°C</div>
                        <div class="weather-desc">${weather.desc}</div>
                    </div>
                </div>
                <div class="weather-forecast">
                    ${forecastHtml}
                </div>
            </div>
        `;
    }
}

// 新闻功能 - 延迟加载
async function initNews() {
    try {
        // 使用60秒读懂世界新闻API
        console.log('尝试获取新闻: 60秒读懂世界');
        const response = await fetch('https://60s.viki.moe/v2/60s', {
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (!response.ok) {
            console.warn(`60秒读懂世界 返回错误状态: ${response.status}`);
            renderDefaultNews();
            return;
        }
        
        const data = await response.json();
        console.log('60秒读懂世界响应:', JSON.stringify(data, null, 2));
        
        if (data.code === 200 && data.data && data.data.news && Array.isArray(data.data.news)) {
            // 只提取新闻内容，忽略图片、每日一句等其他信息
            const newsItems = data.data.news.map((content, index) => ({
                title: content,
                link: data.data.link || '#',
                pubDate: new Date().toISOString(),
                source: '60秒读懂世界'
            }));
            
            console.log(`成功获取 ${newsItems.length} 条新闻`);
            renderNews(newsItems.slice(0, 8));
            return;
        }
        
        console.warn('60秒读懂世界数据格式不符:', data);
        renderDefaultNews();
    } catch (error) {
        console.error('获取新闻失败:', error);
        renderDefaultNews();
    }
}

function renderDefaultNews() {
    // 显示空状态，不显示假数据
    const cardGrid = document.getElementById('cardGrid');
    const newsCard = document.createElement('div');
    newsCard.className = 'card';
    
    newsCard.innerHTML = `
        <div class="card-header">
            <div class="card-title">60秒读懂世界</div>
        </div>
        <div class="news-empty">
            <div class="news-empty-text">暂无新闻数据</div>
        </div>
    `;
    
    cardGrid.appendChild(newsCard);
}

function renderNews(items) {
    const cardGrid = document.getElementById('cardGrid');
    const newsCard = document.createElement('div');
    newsCard.className = 'card';
    
    const maxTitleLength = 16; // 所有端统一显示16个字
    
    // 构建新闻列表HTML
    const newsHtml = items.map((item, index) => {
        const date = new Date(item.pubDate);
        const timeStr = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
        
        // 截断标题为16个字
        let displayTitle = item.title;
        if (item.title.length > maxTitleLength) {
            displayTitle = item.title.substring(0, maxTitleLength) + '...';
        }
        
        return `
            <div class="news-item" onclick="window.open('${item.link}', '_blank')">
                <span class="news-title" data-full-title="${item.title}" title="${item.title}">${displayTitle}</span>
                <span class="news-time">${timeStr}</span>
            </div>
        `;
    }).join('');
    
    newsCard.innerHTML = `
        <div class="card-header">
            <div class="card-title">60秒读懂世界</div>
        </div>
        <div class="news-list">
            ${newsHtml}
        </div>
    `;
    
    cardGrid.appendChild(newsCard);
}



// 股票功能 - 延迟加载
function initStocks() {
    const stocks = StockManager.getAll();
    renderStocks(stocks);
}

function renderStocks(stocks) {
    const cardGrid = document.getElementById('cardGrid');
    const stockCard = document.createElement('div');
    stockCard.className = 'card';
    stockCard.style.cursor = 'pointer';
    stockCard.onclick = (e) => {
        // 如果点击的是按钮，不跳转
        if (e.target.closest('.icon-btn')) return;
        // 跳转到第三方股票网站
        window.open('https://finance.sina.com.cn/stock/', '_blank');
    };
    
    // 只显示前5个股票摘要
    const displayStocks = stocks.slice(0, 5);
    
    const stockHtml = displayStocks.map(stock => {
        return `
            <div class="stock-item">
                <div class="stock-name">${stock.name}</div>
                <div class="stock-info">
                    <div class="stock-price">加载中...</div>
                    <div class="stock-change">--</div>
                </div>
            </div>
        `;
    }).join('');
    
    stockCard.innerHTML = `
        <div class="card-header">
            <div class="card-title">股票行情</div>
            <div class="card-actions">
                <button class="icon-btn" onclick="event.stopPropagation(); openStockManager()" title="管理自选股">⚙️</button>
            </div>
        </div>
        <div class="stock-list">
            ${stockHtml}
        </div>
    `;
    
    cardGrid.appendChild(stockCard);
    
    // 异步加载股票数据
    loadStockPreview(displayStocks);
}

async function loadStockPreview(stocks) {
    const promises = stocks.map(async (stock, i) => {
        try {
            let price, change;
            
            if (stock.market === 'cn') {
                // 使用东方财富API
                // 根据股票代码判断市场: 6开头或000001为上海(1), 其他为深圳(0)
                const cleanCode = stock.code.replace(/^(sh|sz)/i, '');
                const marketPrefix = cleanCode.startsWith('6') || cleanCode === '000001' ? '1' : '0';
                const secid = `${marketPrefix}.${cleanCode}`;
                const response = await fetch(`https://push2.eastmoney.com/api/qt/stock/get?secid=${secid}&fields=f43,f57,f58,f169,f170`);
                const data = await response.json();
                
                if (data && data.data && data.data.f43) {
                    // f43: 最新价(单位:分), f169: 涨跌额, f170: 涨跌幅
                    const latestPrice = data.data.f43 / 100; // 转换为元
                    const changePercent = data.data.f170 / 100; // 转换为百分比
                    
                    price = latestPrice.toFixed(2);
                    change = changePercent.toFixed(2);
                }
            } else {
                price = (Math.random() * 200 + 50).toFixed(2);
                change = (Math.random() * 10 - 5).toFixed(2);
            }
            
            // 更新对应的DOM元素
            const stockItems = document.querySelectorAll('.stock-item');
            if (stockItems[i]) {
                const priceEl = stockItems[i].querySelector('.stock-price');
                const changeEl = stockItems[i].querySelector('.stock-change');
                
                if (priceEl) priceEl.textContent = price || '--';
                if (changeEl) {
                    const isUp = parseFloat(change) >= 0;
                    changeEl.textContent = `${isUp ? '+' : ''}${change || 0}%`;
                    changeEl.className = `stock-change ${isUp ? 'up' : 'down'}`;
                }
            }
        } catch (error) {
            console.error(`获取${stock.name}数据失败:`, error);
        }
    });
    
    // 等待所有股票数据加载完成
    return Promise.all(promises);
}

// 主题切换
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    ThemeManager.set(newTheme);
    showToast(`已切换到${newTheme === 'dark' ? '暗黑' : '亮色'}主题`, 'success');
}

// 回到顶部功能 - 延迟初始化
function initBackToTop() {
    const backToTopBtn = document.getElementById('get-top');
    
    if (!backToTopBtn) return;
    
    // 监听滚动事件（使用节流优化性能）
    window.addEventListener('scroll', throttle(() => {
        if (window.pageYOffset > 300) {
            backToTopBtn.style.display = 'flex';
        } else {
            backToTopBtn.style.display = 'none';
        }
    }, 200));
    
    // 点击回到顶部
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// 音乐播放器初始化 - 延迟加载
let musicPlayer = null;
let clickTimer = null;
let broadcastChannel = null; // 跨页面通信通道

function initMusic() {
    const musicFab = document.getElementById('musicFab');
    const musicIcon = document.getElementById('musicIcon');
    
    if (!musicFab) return;
    
    // 获取音乐配置
    const config = MusicConfigManager.get();
    
    // 如果没有配置文件夹URL，隐藏按钮
    if (!config.folderUrl) {
        console.warn('未配置音乐文件夹URL，请在storage.js中设置MusicConfigManager.getDefaultConfig()的folderUrl');
        musicFab.style.display = 'none';
        return;
    }
    
    // 延迟创建音乐播放器实例，避免阻塞首屏
    setTimeout(() => {
        // 创建音乐播放器实例
        musicPlayer = new MusicPlayer();
        
        // 设置跨页面通信
        setupBroadcastChannel();
        
        // 初始化播放器
        musicPlayer.init(config.folderUrl).then(() => {
            console.log('音乐播放器初始化成功');
            
            // 尝试恢复之前的播放状态
            restorePlaybackState();
            
            updateMusicIcon();
        }).catch(err => {
            console.error('音乐播放器初始化失败:', err);
            musicFab.style.display = 'none';
        });
    }, 500);
    
    // 单击事件：播放/暂停
    musicFab.addEventListener('click', (e) => {
        // 防止双击触发单击
        if (clickTimer) {
            clearTimeout(clickTimer);
            clickTimer = null;
            return;
        }
        
        clickTimer = setTimeout(() => {
            clickTimer = null;
            toggleMusicPlay();
        }, 250);
    });
    
    // 双击事件：打开完整播放器页面
    musicFab.addEventListener('dblclick', (e) => {
        if (clickTimer) {
            clearTimeout(clickTimer);
            clickTimer = null;
        }
        openMusicPlayerPage();
    });
}

// 设置跨页面通信
function setupBroadcastChannel() {
    if (typeof BroadcastChannel !== 'undefined') {
        broadcastChannel = new BroadcastChannel('music_sync');
        
        broadcastChannel.onmessage = (event) => {
            if (event.data.type === 'state_update') {
                handleRemoteStateUpdate(event.data.state);
            }
        };
    }
}

// 处理远程状态更新
function handleRemoteStateUpdate(remoteState) {
    if (!musicPlayer || !remoteState) return;
    
    // 更新本地播放器状态
    musicPlayer.isPlaying = remoteState.isPlaying;
    musicPlayer.currentIndex = remoteState.currentIndex;
    musicPlayer.volume = remoteState.volume;
    musicPlayer.shuffleMode = remoteState.shuffleMode;
    
    updateMusicIcon();
}

// 恢复播放状态（从localStorage读取）
function restorePlaybackState() {
    try {
        const savedState = localStorage.getItem('music_state');
        if (!savedState) return;
        
        const state = JSON.parse(savedState);
        
        // 如果之前有播放记录，恢复到相同的状态（但不自动播放）
        if (state.currentIndex >= 0 && state.currentIndex < musicPlayer.playlist.length) {
            console.log('恢复播放状态（不自动播放）:', state);
            
            // 设置当前歌曲索引
            musicPlayer.currentIndex = state.currentIndex;
            
            // 恢复播放进度
            if (state.currentTime) {
                musicPlayer.audio.currentTime = state.currentTime;
            }
            
            // 恢复音量
            if (state.volume !== undefined) {
                musicPlayer.setVolume(state.volume);
            }
            
            // 注意：不再自动播放，等待用户点击
            console.log('已恢复状态，等待用户点击播放');
        }
    } catch (error) {
        console.error('恢复播放状态失败:', error);
    }
}

// 切换播放/暂停
function toggleMusicPlay() {
    if (!musicPlayer) return;
    
    if (musicPlayer.isPlaying) {
        musicPlayer.pause();
    } else {
        if (musicPlayer.playlist.length === 0) {
            alert('播放列表为空，请检查音乐文件夹配置');
            return;
        }
        
        if (musicPlayer.currentIndex === -1) {
            // 首次播放，随机选择一首
            musicPlayer.playRandom();
        } else {
            musicPlayer.play(musicPlayer.currentIndex);
        }
    }
    
    updateMusicIcon();
}

// 更新音乐图标状态
function updateMusicIcon() {
    const musicFab = document.getElementById('musicFab');
    const musicIcon = document.getElementById('musicIcon');
    
    if (!musicFab || !musicIcon) return;
    
    if (musicPlayer && musicPlayer.isPlaying) {
        musicFab.classList.add('playing');
        musicIcon.textContent = '🎶';
    } else {
        musicFab.classList.remove('playing');
        musicIcon.textContent = '🎵';
    }
}

// 移动端汉堡菜单
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navCenter = document.getElementById('navCenter');
    
    if (!mobileMenuBtn || !navCenter) return;
    
    // 点击汉堡按钮切换菜单
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navCenter.classList.toggle('active');
    });
    
    // 点击导航项后关闭菜单
    navCenter.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navCenter.classList.remove('active');
        });
    });
    
    // 点击页面其他地方关闭菜单
    document.addEventListener('click', (e) => {
        if (!navCenter.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
            mobileMenuBtn.classList.remove('active');
            navCenter.classList.remove('active');
        }
    });
}

// 打开完整播放器页面
function openMusicPlayerPage() {
    if (musicPlayer) {
        // 在跳转前先保存当前播放状态
        musicPlayer.saveState();
        console.log('已保存播放状态，准备跳转到播放器页面');
    }
    
    window.open('music-player.html', '_blank');
}
