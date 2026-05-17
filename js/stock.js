// 自选股管理功能

// 打开自选股管理
function openStockManager() {
    openModal('stockModal');
    renderStockManager();
}

// 关闭自选股管理
function closeStockManager() {
    closeModal('stockModal');
    // 刷新主页面的股票显示
    location.reload();
}

// 渲染自选股管理器
function renderStockManager() {
    const stockContent = document.getElementById('stockContent');
    const stocks = StockManager.getAll();
    
    let tableHtml = `
        <div class="toolbar">
            <input type="text" class="search-input-small" id="stockSearchInput" placeholder="搜索股票代码或名称..." oninput="searchStocks()">
            <button class="btn-secondary" onclick="showImportModal()">📥 导入</button>
            <button class="btn-secondary" onclick="exportStocks()">📤 导出</button>
        </div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>股票名称</th>
                    <th>代码</th>
                    <th>市场</th>
                    <th>当前价</th>
                    <th>涨跌幅</th>
                    <th>操作</th>
                </tr>
            </thead>
            <tbody id="stockTableBody">
    `;
    
    stocks.forEach((stock, index) => {
        const marketNames = {
            'cn': 'A股',
            'hk': '港股',
            'us': '美股',
            'crypto': '加密货币'
        };
        
        tableHtml += `
            <tr data-index="${index}">
                <td>${stock.name}</td>
                <td>${stock.code}</td>
                <td>${marketNames[stock.market] || stock.market}</td>
                <td id="price-${index}">--</td>
                <td id="change-${index}">--</td>
                <td>
                    <button class="icon-btn" onclick="removeStock(${index})" title="删除">🗑️</button>
                </td>
            </tr>
        `;
    });
    
    tableHtml += `
            </tbody>
        </table>
        <div style="margin-top: 24px; text-align: center;">
            <button class="btn-primary" style="width: auto; padding: 12px 32px;" onclick="showAddStockModal()">+ 添加股票</button>
        </div>
    `;
    
    stockContent.innerHTML = tableHtml;
    
    // 加载实时价格
    loadStockPrices(stocks);
}

// 加载股票价格
async function loadStockPrices(stocks) {
    for (let i = 0; i < stocks.length; i++) {
        const stock = stocks[i];
        try {
            let price, change;
            
            if (stock.market === 'cn') {
                // A股使用东方财富API
                const secid = stock.code.startsWith('6') ? `1.${stock.code}` : `0.${stock.code}`;
                const response = await fetch(`https://push2.eastmoney.com/api/qt/stock/get?secid=${secid}&fields=f43,f57,f58,f169,f170`);
                const data = await response.json();
                
                if (data && data.data) {
                    // f43: 最新价(单位:分), f169: 涨跌额, f170: 涨跌幅
                    const latestPrice = data.data.f43 / 100; // 转换为元
                    const changePercent = data.data.f170 / 100; // 转换为百分比
                    
                    price = latestPrice.toFixed(2);
                    change = changePercent.toFixed(2);
                }
            } else if (stock.market === 'us') {
                // 美股使用模拟数据 (实际可接入Alpha Vantage等API)
                price = (Math.random() * 200 + 50).toFixed(2);
                change = (Math.random() * 10 - 5).toFixed(2);
            } else if (stock.market === 'crypto') {
                // 加密货币使用模拟数据
                price = (Math.random() * 50000 + 1000).toFixed(2);
                change = (Math.random() * 20 - 10).toFixed(2);
            }
            
            const priceEl = document.getElementById(`price-${i}`);
            const changeEl = document.getElementById(`change-${i}`);
            
            if (priceEl && changeEl) {
                priceEl.textContent = price || '--';
                
                const isUp = parseFloat(change) >= 0;
                changeEl.textContent = `${isUp ? '+' : ''}${change || 0}%`;
                changeEl.className = isUp ? 'stock-change up' : 'stock-change down';
            }
        } catch (error) {
            console.error(`获取${stock.name}价格失败:`, error);
        }
    }
}

// 显示添加股票模态框
function showAddStockModal() {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.id = 'addStockModal';
    
    modal.innerHTML = `
        <div class="modal-content modal-small">
            <div class="modal-header">
                <h3>添加股票</h3>
                <button class="modal-close" onclick="closeModal('addStockModal')">&times;</button>
            </div>
            <div class="modal-body">
                <div class="form-group">
                    <label>市场类型</label>
                    <select id="marketType" onchange="updateMarketPlaceholder()">
                        <option value="cn">A股</option>
                        <option value="hk">港股</option>
                        <option value="us">美股</option>
                        <option value="crypto">加密货币</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>股票代码</label>
                    <input type="text" id="stockCodeInput" placeholder="例如: sh000001" oninput="searchStockCode()">
                </div>
                <div id="stockSearchResults" style="margin-top: 16px;"></div>
                <button class="btn-primary" onclick="addStockFromSearch()" id="addStockBtn" style="display: none;">添加</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    modal.onclick = (e) => {
        if (e.target === modal) {
            closeModal('addStockModal');
        }
    };
}

// 更新市场提示
function updateMarketPlaceholder() {
    const marketType = document.getElementById('marketType').value;
    const input = document.getElementById('stockCodeInput');
    
    const placeholders = {
        'cn': '例如: sh000001 (上证指数)',
        'hk': '例如: 00700 (腾讯)',
        'us': '例如: AAPL (苹果)',
        'crypto': '例如: BTC (比特币)'
    };
    
    input.placeholder = placeholders[marketType] || '输入代码';
}

// 搜索股票代码
async function searchStockCode() {
    const code = document.getElementById('stockCodeInput').value.trim();
    const resultsDiv = document.getElementById('stockSearchResults');
    const addBtn = document.getElementById('addStockBtn');
    
    if (!code || code.length < 2) {
        resultsDiv.innerHTML = '';
        addBtn.style.display = 'none';
        return;
    }
    
    const marketType = document.getElementById('marketType').value;
    
    // 简单模拟搜索结果
    const mockResults = [
        { code: code, name: `${code} 股票`, market: marketType }
    ];
    
    let html = '<div style="border: 1px solid var(--border-color); border-radius: 4px; overflow: hidden;">';
    mockResults.forEach((result, index) => {
        html += `
            <div style="padding: 12px; border-bottom: 1px solid var(--border-color); cursor: pointer; transition: background 0.2s;"
                 onclick="selectStockResult('${result.code}', '${result.name}', '${result.market}')"
                 onmouseover="this.style.background='rgba(24,144,255,0.05)'"
                 onmouseout="this.style.background=''">
                <div style="font-weight: 500;">${result.name}</div>
                <div style="font-size: 12px; color: var(--text-tertiary);">${result.code}</div>
            </div>
        `;
    });
    html += '</div>';
    
    resultsDiv.innerHTML = html;
    addBtn.style.display = 'none';
}

// 选择搜索结果
let selectedStockResult = null;

function selectStockResult(code, name, market) {
    selectedStockResult = { code, name, market };
    document.getElementById('stockCodeInput').value = code;
    document.getElementById('addStockBtn').style.display = 'block';
}

// 添加股票
function addStockFromSearch() {
    if (!selectedStockResult) {
        showToast('请先搜索并选择股票', 'error');
        return;
    }
    
    const stocks = StockManager.getAll();
    
    // 检查是否已存在
    if (stocks.some(s => s.code === selectedStockResult.code)) {
        showToast('该股票已在自选股列表中', 'error');
        return;
    }
    
    stocks.push(selectedStockResult);
    StockManager.setAll(stocks);
    
    showToast('股票已添加', 'success');
    closeModal('addStockModal');
    renderStockManager();
}

// 删除股票
async function removeStock(index) {
    const confirmed = await confirmDialog('确定要删除这个股票吗?');
    if (confirmed) {
        const stocks = StockManager.getAll();
        stocks.splice(index, 1);
        StockManager.setAll(stocks);
        showToast('股票已删除', 'success');
        renderStockManager();
    }
}

// 显示导入模态框
function showImportModal() {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.id = 'importModal';
    
    modal.innerHTML = `
        <div class="modal-content modal-small">
            <div class="modal-header">
                <h3>批量导入股票</h3>
                <button class="modal-close" onclick="closeModal('importModal')">&times;</button>
            </div>
            <div class="modal-body">
                <div class="form-group">
                    <label>粘贴股票代码列表 (每行一个)</label>
                    <textarea id="importStocksInput" rows="8" placeholder="例如:
sh000001
sz399001
AAPL
BTC"></textarea>
                </div>
                <div class="form-group">
                    <label>市场类型</label>
                    <select id="importMarketType">
                        <option value="cn">A股</option>
                        <option value="hk">港股</option>
                        <option value="us">美股</option>
                        <option value="crypto">加密货币</option>
                    </select>
                </div>
                <button class="btn-primary" onclick="importStocks()">导入</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    modal.onclick = (e) => {
        if (e.target === modal) {
            closeModal('importModal');
        }
    };
}

// 导入股票
function importStocks() {
    const input = document.getElementById('importStocksInput').value.trim();
    const market = document.getElementById('importMarketType').value;
    
    if (!input) {
        showToast('请输入股票代码', 'error');
        return;
    }
    
    const codes = input.split('\n').map(c => c.trim()).filter(c => c);
    const stocks = StockManager.getAll();
    
    let addedCount = 0;
    codes.forEach(code => {
        if (!stocks.some(s => s.code === code)) {
            stocks.push({
                code: code,
                name: code,
                market: market
            });
            addedCount++;
        }
    });
    
    StockManager.setAll(stocks);
    showToast(`成功导入 ${addedCount} 个股票`, 'success');
    closeModal('importModal');
    renderStockManager();
}

// 导出股票
function exportStocks() {
    const stocks = StockManager.getAll();
    const dataStr = JSON.stringify(stocks, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `自选股_${formatDate()}.json`;
    link.click();
    
    showToast('导出成功', 'success');
}

// 搜索股票 (在表格中过滤)
function searchStocks() {
    const keyword = document.getElementById('stockSearchInput').value.trim().toLowerCase();
    const rows = document.querySelectorAll('#stockTableBody tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(keyword) ? '' : 'none';
    });
}
