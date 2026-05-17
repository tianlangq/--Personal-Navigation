// 音乐播放器核心模块

class MusicPlayer {
    constructor() {
        this.audio = new Audio();
        this.playlist = [];
        this.currentIndex = -1;
        this.isPlaying = false;
        this.shuffleMode = true; // 默认随机播放
        this.volume = 0.7;
        this.folderUrl = '';
        this.progressSaveInterval = null; // 进度保存定时器
        this.lastSaveTime = 0; // 上次保存时间
        
        // 初始化音频事件监听
        this.audio.addEventListener('ended', () => this.playNext());
        this.audio.addEventListener('error', (e) => this.handleError(e));
        this.audio.addEventListener('timeupdate', () => this.onTimeUpdate());
        
        // 从localStorage加载状态
        this.loadState();
    }
    
    // 初始化播放器
    async init(folderUrl, autoPlay = false) {
        this.folderUrl = folderUrl;
        console.log('音乐播放器初始化:', folderUrl);
        
        // 加载播放列表
        await this.loadPlaylist();
        
        // 恢复播放状态
        if (this.playlist.length > 0) {
            this.audio.volume = this.volume;
            
            // 如果允许自动播放且之前正在播放，恢复播放
            if (autoPlay && this.isPlaying && this.currentIndex >= 0) {
                await this.play(this.currentIndex);
            }
        }
    }
    
    // 从服务器加载音乐列表
    async loadPlaylist() {
        try {
            console.log('加载音乐列表:', this.folderUrl);
            
            // 尝试获取目录列表
            const response = await fetch(this.folderUrl);
            const html = await response.text();
            
            // 解析HTML目录列表，提取MP3文件
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            const links = doc.querySelectorAll('a[href]');
            
            this.playlist = [];
            links.forEach(link => {
                const href = link.getAttribute('href');
                if (href && (href.endsWith('.mp3') || href.endsWith('.MP3'))) {
                    const url = this.folderUrl + (this.folderUrl.endsWith('/') ? '' : '/') + href;
                    const name = decodeURIComponent(href.replace(/\.mp3$/i, ''));
                    this.playlist.push({ url, name });
                }
            });
            
            console.log(`成功加载 ${this.playlist.length} 首歌曲`);
            
            // 不再自动保存到localStorage，避免占用过多存储空间
            // this.savePlaylist();
            
        } catch (error) {
            console.error('加载音乐列表失败:', error);
            console.warn('尝试使用手动配置的播放列表...');
            
            // 如果自动扫描失败，尝试使用手动配置的播放列表
            await this.loadManualPlaylist();
        }
    }
    
    // 手动配置播放列表（用于本地测试）
    async loadManualPlaylist() {
        try {
            // 检查是否有手动配置的播放列表
            const manualList = localStorage.getItem('music_manual_playlist');
            if (manualList) {
                this.playlist = JSON.parse(manualList);
                console.log(`使用手动配置的播放列表: ${this.playlist.length} 首歌曲`);
                this.savePlaylist();
                return;
            }
            
            // 如果没有手动配置，尝试添加一个默认测试文件
            console.log('未找到手动配置，尝试添加测试文件...');
            const testFile = this.folderUrl + '六月宏观经济及市场投资展望.mp3';
            
            // 验证文件是否存在
            const response = await fetch(testFile, { method: 'HEAD' });
            if (response.ok) {
                this.playlist = [{
                    url: testFile,
                    name: '六月宏观经济及市场投资展望'
                }];
                console.log('成功添加测试文件');
                this.savePlaylist();
                
                // 保存为手动配置
                localStorage.setItem('music_manual_playlist', JSON.stringify(this.playlist));
            } else {
                console.warn('测试文件不存在，请检查路径配置');
                this.playlist = [];
            }
        } catch (error) {
            console.error('手动加载播放列表失败:', error);
            // 最后尝试从缓存加载
            this.loadCachedPlaylist();
        }
    }
    
    // 从缓存加载播放列表
    loadCachedPlaylist() {
        try {
            const cached = localStorage.getItem('music_playlist');
            if (cached) {
                this.playlist = JSON.parse(cached);
                console.log(`从缓存加载 ${this.playlist.length} 首歌曲`);
            }
        } catch (error) {
            console.error('加载缓存播放列表失败:', error);
        }
    }
    
    // 保存播放列表到缓存
    savePlaylist() {
        try {
            localStorage.setItem('music_playlist', JSON.stringify(this.playlist));
        } catch (error) {
            console.error('保存播放列表失败:', error);
        }
    }
    
    // 随机播放
    playRandom() {
        if (this.playlist.length === 0) {
            console.warn('播放列表为空');
            return;
        }
        
        let randomIndex;
        do {
            randomIndex = Math.floor(Math.random() * this.playlist.length);
        } while (randomIndex === this.currentIndex && this.playlist.length > 1);
        
        this.play(randomIndex);
    }
    
    // 播放指定索引的歌曲
    async play(index) {
        if (index < 0 || index >= this.playlist.length) {
            console.error('无效的播放索引:', index);
            return;
        }
        
        try {
            this.currentIndex = index;
            const song = this.playlist[index];
            
            console.log('播放:', song.name);
            
            this.audio.src = song.url;
            this.audio.volume = this.volume;
            await this.audio.play();
            
            this.isPlaying = true;
            this.startProgressSave(); // 开始进度保存
            this.saveState();
            
            // 触发自定义事件
            this.dispatchEvent('play', { song, index });
            
        } catch (error) {
            console.error('播放失败:', error);
            this.isPlaying = false;
            this.saveState();
        }
    }
    
    // 暂停播放
    pause() {
        this.audio.pause();
        this.isPlaying = false;
        this.stopProgressSave(); // 停止进度保存
        this.saveState();
        this.dispatchEvent('pause');
    }
    
    // 播放/暂停切换
    toggle() {
        if (this.isPlaying) {
            this.pause();
        } else {
            if (this.currentIndex >= 0) {
                this.play(this.currentIndex);
            } else {
                this.playRandom();
            }
        }
    }
    
    // 下一首
    playNext() {
        if (this.playlist.length === 0) return;
        
        if (this.shuffleMode) {
            this.playRandom();
        } else {
            const nextIndex = (this.currentIndex + 1) % this.playlist.length;
            this.play(nextIndex);
        }
    }
    
    // 上一首
    playPrev() {
        if (this.playlist.length === 0) return;
        
        if (this.currentIndex > 0) {
            this.play(this.currentIndex - 1);
        } else {
            this.play(this.playlist.length - 1);
        }
    }
    
    // 设置音量
    setVolume(volume) {
        this.volume = Math.max(0, Math.min(1, volume));
        this.audio.volume = this.volume;
        this.saveState();
    }
    
    // 获取当前歌曲信息
    getCurrentSong() {
        if (this.currentIndex >= 0 && this.playlist[this.currentIndex]) {
            return this.playlist[this.currentIndex];
        }
        return null;
    }
    
    // 获取播放进度
    getProgress() {
        if (this.audio.duration) {
            return {
                current: this.audio.currentTime,
                duration: this.audio.duration,
                percent: (this.audio.currentTime / this.audio.duration) * 100
            };
        }
        return { current: 0, duration: 0, percent: 0 };
    }
    
    // 跳转到指定位置
    seek(time) {
        if (this.audio.duration) {
            this.audio.currentTime = time;
        }
    }
    
    // 保存播放状态
    saveState() {
        try {
            const state = {
                isPlaying: this.isPlaying,
                currentIndex: this.currentIndex,
                volume: this.volume,
                currentTime: this.audio.currentTime,
                shuffleMode: this.shuffleMode,
                timestamp: Date.now() // 添加时间戳
            };
            localStorage.setItem('music_state', JSON.stringify(state));
            
            // 广播状态变化到其他页面
            this.broadcastState(state);
        } catch (error) {
            console.error('保存播放状态失败:', error);
        }
    }
    
    // 跨页面广播状态
    broadcastState(state) {
        try {
            if (typeof BroadcastChannel !== 'undefined') {
                const channel = new BroadcastChannel('music_sync');
                channel.postMessage({
                    type: 'state_update',
                    state: state
                });
                channel.close();
            }
        } catch (error) {
            // BroadcastChannel 不支持时静默失败
        }
    }
    
    // 加载播放状态
    loadState() {
        try {
            const state = localStorage.getItem('music_state');
            if (state) {
                const parsed = JSON.parse(state);
                this.isPlaying = parsed.isPlaying || false;
                this.currentIndex = parsed.currentIndex || -1;
                this.volume = parsed.volume || 0.7;
                this.shuffleMode = parsed.shuffleMode !== false; // 默认开启随机播放
                
                if (parsed.currentTime) {
                    // 注意：这里不设置currentTime，因为音频还未加载
                    this.savedCurrentTime = parsed.currentTime;
                }
            }
        } catch (error) {
            console.error('加载播放状态失败:', error);
        }
    }
    
    // 处理播放错误
    handleError(error) {
        console.error('音频播放错误:', error);
        // 尝试播放下一首
        setTimeout(() => this.playNext(), 1000);
    }
    
    // 触发自定义事件
    dispatchEvent(eventName, data = {}) {
        const event = new CustomEvent(`music:${eventName}`, { detail: data });
        window.dispatchEvent(event);
    }
    
    // 添加事件监听
    on(eventName, callback) {
        window.addEventListener(`music:${eventName}`, callback);
    }
    
    // 移除事件监听
    off(eventName, callback) {
        window.removeEventListener(`music:${eventName}`, callback);
    }
    
    // 时间更新事件处理（定期保存进度）
    onTimeUpdate() {
        // 每3秒保存一次进度，避免频繁写入localStorage
        if (this.isPlaying && this.audio.currentTime > 0) {
            const now = Date.now();
            if ((now - this.lastSaveTime) > 3000) {
                this.saveState();
                this.lastSaveTime = now;
            }
        }
    }
    
    // 开始进度保存
    startProgressSave() {
        this.lastSaveTime = Date.now();
        // 立即保存一次状态，确保初始进度被记录
        this.saveState();
    }
    
    // 停止进度保存
    stopProgressSave() {
        this.lastSaveTime = null;
    }
    
    // 清理资源，防止内存泄漏
    destroy() {
        // 暂停播放
        if (this.isPlaying) {
            this.pause();
        }
        
        // 清除音频源
        this.audio.src = '';
        this.audio.load();
        
        // 清空播放列表
        this.playlist = [];
        this.currentIndex = -1;
        
        // 停止进度保存
        this.stopProgressSave();
        
        console.log('音乐播放器资源已清理');
    }
}
