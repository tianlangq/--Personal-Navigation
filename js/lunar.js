// 农历转换工具

const LunarCalendar = {
    // 农历信息 1900-2100
    lunarInfo: [
        0x04bd8, 0x04ae0, 0x0a570, 0x054d5, 0x0d260, 0x0d950, 0x16554, 0x056a0, 0x09ad0, 0x055d2,
        0x04ae0, 0x0a5b6, 0x0a4d0, 0x0d250, 0x1d255, 0x0b540, 0x0d6a0, 0x0ada2, 0x095b0, 0x14977,
        0x04970, 0x0a4b0, 0x0b4b5, 0x06a50, 0x06d40, 0x1ab54, 0x02b60, 0x09570, 0x052f2, 0x04970,
        0x06566, 0x0d4a0, 0x0ea50, 0x06e95, 0x05ad0, 0x02b60, 0x186e3, 0x092e0, 0x1c8d7, 0x0c950,
        0x0d4a0, 0x1d8a6, 0x0b550, 0x056a0, 0x1a5b4, 0x025d0, 0x092d0, 0x0d2b2, 0x0a950, 0x0b557,
        0x06ca0, 0x0b550, 0x15355, 0x04da0, 0x0a5b0, 0x14573, 0x052b0, 0x0a9a8, 0x0e950, 0x06aa0,
        0x0aea6, 0x0ab50, 0x04b60, 0x0aae4, 0x0a570, 0x05260, 0x0f263, 0x0d950, 0x05b57, 0x056a0,
        0x096d0, 0x04dd5, 0x04ad0, 0x0a4d0, 0x0d4d4, 0x0d250, 0x0d558, 0x0b540, 0x0b6a0, 0x195a6,
        0x095b0, 0x049b0, 0x0a974, 0x0a4b0, 0x0b27a, 0x06a50, 0x06d40, 0x0af46, 0x0ab60, 0x09570,
        0x04af5, 0x04970, 0x064b0, 0x074a3, 0x0ea50, 0x06b58, 0x05ac0, 0x0ab60, 0x096d5, 0x092e0,
        0x0c960, 0x0d954, 0x0d4a0, 0x0da50, 0x07552, 0x056a0, 0x0abb7, 0x025d0, 0x092d0, 0x0cab5,
        0x0a950, 0x0b4a0, 0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, 0x15176, 0x052b0, 0x0a930,
        0x07954, 0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6, 0x0a4e0, 0x0d260, 0x0ea65, 0x0d530,
        0x05aa0, 0x076a3, 0x096d0, 0x04afb, 0x04ad0, 0x0a4d0, 0x1d0b6, 0x0d250, 0x0d520, 0x0dd45,
        0x0b5a0, 0x056d0, 0x055b2, 0x049b0, 0x0a577, 0x0a4b0, 0x0aa50, 0x1b255, 0x06d20, 0x0ada0,
        0x14b63, 0x09370, 0x049f8, 0x04970, 0x064b0, 0x168a6, 0x0ea50, 0x06b20, 0x1a6c4, 0x0aae0,
        0x092e0, 0x0d2e3, 0x0c960, 0x0d557, 0x0d4a0, 0x0da50, 0x05d55, 0x056a0, 0x0a6d0, 0x055d4,
        0x052d0, 0x0a9b8, 0x0a950, 0x0b4a0, 0x0b6a6, 0x0ad50, 0x055a0, 0x0aba4, 0x0a5b0, 0x052b0,
        0x0b273, 0x06930, 0x07337, 0x06aa0, 0x0ad50, 0x14b55, 0x04b60, 0x0a570, 0x054e4, 0x0d160,
        0x0e968, 0x0d520, 0x0daa0, 0x16aa6, 0x056d0, 0x04ae0, 0x0a9d4, 0x0a4d0, 0x0d150, 0x0f252,
        0x0d520
    ],

    // 天干
    Gan: ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'],
    // 地支
    Zhi: ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'],
    // 生肖
    Animals: ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪'],
    // 农历月
    lunarMonths: ['正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬', '腊'],
    // 农历日
    lunarDays: [
        '初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十',
        '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
        '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十'
    ],

    // 节气名称
    solarTerm: [
        '小寒', '大寒', '立春', '雨水', '惊蛰', '春分',
        '清明', '谷雨', '立夏', '小满', '芒种', '夏至',
        '小暑', '大暑', '立秋', '处暑', '白露', '秋分',
        '寒露', '霜降', '立冬', '小雪', '大雪', '冬至'
    ],

    // 24节气数据(1900-2100年)
    sTermInfo: [
        0, 21208, 42467, 63836, 85337, 107014, 128867, 150921, 173149, 195551, 218072, 240693,
        263343, 285989, 308563, 331033, 353350, 375494, 397447, 419210, 440795, 462224, 483532, 504758
    ],

    // 公历节日
    solarFestival: {
        '0101': '元旦',
        '0214': '情人节',
        '0308': '妇女节',
        '0312': '植树节',
        '0315': '消费者权益日',
        '0401': '愚人节',
        '0422': '地球日',
        '0501': '劳动节',
        '0504': '青年节',
        '0512': '护士节',
        '0601': '儿童节',
        '0701': '建党节',
        '0801': '建军节',
        '0910': '教师节',
        '0930': '烈士纪念日',
        '1001': '国庆节',
        '1024': '程序员节',
        '1224': '平安夜',
        '1225': '圣诞节'
    },

    // 农历节日
    lunarFestival: {
        '0101': '春节',
        '0115': '元宵节',
        '0202': '龙抬头',
        '0303': '上巳节',
        '0505': '端午节',
        '0707': '七夕',
        '0715': '中元节',
        '0815': '中秋节',
        '0909': '重阳节',
        '1001': '寒衣节',
        '1015': '下元节',
        '1208': '腊八节',
        '1223': '小年'
    },

    // 2026年节假日安排 (休/班)
    holiday2026: {
        // 元旦
        '0101': { type: '休', name: '元旦' },
        '0102': { type: '休', name: '元旦' },
        '0103': { type: '休', name: '元旦' },
        '0104': { type: '班', name: '' },
        // 春节
        '0215': { type: '休', name: '春节' },
        '0216': { type: '休', name: '春节' },
        '0217': { type: '休', name: '春节' },
        '0218': { type: '休', name: '春节' },
        '0219': { type: '休', name: '春节' },
        '0220': { type: '休', name: '春节' },
        '0221': { type: '休', name: '春节' },
        '0214': { type: '班', name: '' },
        '0222': { type: '班', name: '' },
        // 清明
        '0404': { type: '休', name: '清明节' },
        '0405': { type: '休', name: '清明节' },
        '0406': { type: '休', name: '清明节' },
        // 劳动节
        '0501': { type: '休', name: '劳动节' },
        '0502': { type: '休', name: '劳动节' },
        '0503': { type: '休', name: '劳动节' },
        '0504': { type: '班', name: '' },
        // 端午
        '0619': { type: '休', name: '端午节' },
        '0620': { type: '休', name: '端午节' },
        '0621': { type: '休', name: '端午节' },
        // 中秋+国庆
        '1001': { type: '休', name: '国庆节' },
        '1002': { type: '休', name: '国庆节' },
        '1003': { type: '休', name: '国庆节' },
        '1004': { type: '休', name: '国庆节' },
        '1005': { type: '休', name: '国庆节' },
        '1006': { type: '休', name: '国庆节' },
        '1007': { type: '休', name: '国庆节' },
        '0927': { type: '班', name: '' },
        '1010': { type: '班', name: '' }
    },

    // 宜忌数据
    yiJiData: {
        yi: ['出行', '打扫', '签订合同', '交易', '开业', '动土', '祈福', '栽种', '安床', '纳畜', '祭祀', '求子', '修造', '竖柱', '上梁', '安门', '纳采', '订盟', '拆卸', '开光', '起基', '定磉', '开池', '立券', '挂匾', '纳财', '入学', '裁衣', '经络', '置产', '谢土', '安葬', '启钻', '除服', '成服'],
        ji: ['结婚', '搬家', '搬新房', '安葬', '掘井', '破土', '作灶', '理发', '开市', '栽种', '安床', '纳畜', '词讼', '打官司', '诉讼', '掘井', '安碓硙', '塞穴', '谢土', '破屋', '坏垣', '伐木', '作梁', '开仓', '出货财']
    },

    // 计算农历
    lunar(year, month, day) {
        let temp = 0;
        let leap = 0;
        let isLeap = false;
        let i = 0;
        
        // 基准日期：1900年1月31日，农历1900年正月初一
        let baseDate = new Date(1900, 0, 31);
        let objDate = new Date(year, month - 1, day);
        let offset = Math.floor((objDate - baseDate) / 86400000);

        // 1900-2100年的农历数据
        for (i = 1900; i < 2101 && offset > 0; i++) {
            temp = this.lunarYearDays(i);
            offset -= temp;
        }

        if (offset < 0) {
            offset += temp;
            i--;
        }

        let lunarYear = i;
        leap = this.leapMonth(i);
        isLeap = false;

        for (i = 1; i < 13 && offset > 0; i++) {
            if (leap > 0 && i === (leap + 1) && !isLeap) {
                --i;
                isLeap = true;
                temp = this.leapDays(lunarYear);
            } else {
                temp = this.monthDays(lunarYear, i);
            }

            if (isLeap && i === (leap + 1)) {
                isLeap = false;
            }
            offset -= temp;
        }

        if (offset === 0 && leap > 0 && i === leap + 1) {
            if (isLeap) {
                isLeap = false;
            } else {
                isLeap = true;
                --i;
            }
        }

        if (offset < 0) {
            offset += temp;
            --i;
        }

        let lunarMonth = i;
        let lunarDay = offset + 1;

        return {
            year: lunarYear,
            month: lunarMonth,
            day: lunarDay,
            isLeap: isLeap,
            monthName: this.lunarMonths[lunarMonth - 1],
            dayName: this.lunarDays[lunarDay - 1]
        };
    },

    // 农历年天数
    lunarYearDays(year) {
        let sum = 348;
        for (let i = 0x8000; i > 0x8; i >>= 1) {
            sum += (this.lunarInfo[year - 1900] & i) ? 1 : 0;
        }
        return sum + this.leapDays(year);
    },

    // 闰月天数
    leapDays(year) {
        if (this.leapMonth(year)) {
            return (this.lunarInfo[year - 1900] & 0x10000) ? 30 : 29;
        }
        return 0;
    },

    // 闰哪个月
    leapMonth(year) {
        return this.lunarInfo[year - 1900] & 0xf;
    },

    // 农历月天数
    monthDays(year, month) {
        return (this.lunarInfo[year - 1900] & (0x10000 >> month)) ? 30 : 29;
    },

    // 获取干支纪年
    getGanZhi(year) {
        const ganIndex = (year - 4) % 10;
        const zhiIndex = (year - 4) % 12;
        return this.Gan[ganIndex] + this.Zhi[zhiIndex];
    },

    // 获取生肖
    getAnimal(year) {
        return this.Animals[(year - 4) % 12];
    },

    // 获取节气
    getSolarTerm(year, month, day) {
        const termIndex = (year - 1900) * 24;
        let termData = [];
        
        for (let i = 0; i < 24; i++) {
            const termDate = new Date((31556925974.7 * (year - 1900) + this.sTermInfo[i] * 60000) + Date.UTC(1900, 0, 6, 2, 5));
            termData.push({
                name: this.solarTerm[i],
                date: termDate
            });
        }

        const checkDate = new Date(year, month - 1, day);
        for (let term of termData) {
            if (term.date.getFullYear() === year && 
                term.date.getMonth() === month - 1 && 
                term.date.getDate() === day) {
                return term.name;
            }
        }
        return '';
    },

    // 获取节日
    getFestival(year, month, day, lunarData) {
        const dateKey = `${String(month).padStart(2, '0')}${String(day).padStart(2, '0')}`;
        
        // 公历节日
        if (this.solarFestival[dateKey]) {
            return this.solarFestival[dateKey];
        }

        // 农历节日
        const lunarKey = `${String(lunarData.month).padStart(2, '0')}${String(lunarData.day).padStart(2, '0')}`;
        if (this.lunarFestival[lunarKey]) {
            return this.lunarFestival[lunarKey];
        }

        // 节气
        const solarTerm = this.getSolarTerm(year, month, day);
        if (solarTerm) {
            return solarTerm;
        }

        return '';
    },

    // 获取节假日信息
    getHoliday(year, month, day) {
        const dateKey = `${String(month).padStart(2, '0')}${String(day).padStart(2, '0')}`;
        return this.holiday2026[dateKey] || null;
    },

    // 获取宜忌
    getYiJi(year, month, day) {
        // 根据日期计算宜忌
        const dayOfYear = Math.floor((new Date(year, month - 1, day) - new Date(year, 0, 1)) / 86400000);
        const yiIndex = dayOfYear % this.yiJiData.yi.length;
        const jiIndex = dayOfYear % this.yiJiData.ji.length;

        // 显示全部宜忌项
        const yiList = [];
        const jiList = [];
        
        // 宜：显示6项
        for (let i = 0; i < 6; i++) {
            yiList.push(this.yiJiData.yi[(yiIndex + i) % this.yiJiData.yi.length]);
        }
        
        // 忌：显示6项
        for (let i = 0; i < 6; i++) {
            jiList.push(this.yiJiData.ji[(jiIndex + i) % this.yiJiData.ji.length]);
        }

        return {
            yi: yiList,
            ji: jiList
        };
    },

    // 获取农历日期字符串
    getLunarDateString(lunarData) {
        if (lunarData.day === 1) {
            return lunarData.isLeap ? `闰${lunarData.monthName}月` : `${lunarData.monthName}月`;
        }
        return lunarData.dayName;
    }
};
