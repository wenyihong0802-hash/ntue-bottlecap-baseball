# 國立台北教育大學系際瓶蓋棒球賽

## 📋 專案簡介

本專案是為國立台北教育大學設計的系際瓶蓋棒球賽事官方網站。網站包含完整的活動企劃、賽制規則、行銷策略（STP、4P）、SMART 目標分析、預算與效益評估等內容。

## 🎯 主要功能

- **活動介紹** - 瓶蓋棒球的特色與活動基本資訊
- **賽制規則** - 詳細的比賽規則與場地規格
- **賽程安排** - 分組預賽與決賽時程
- **參賽隊伍** - 報名資訊與工作人員招募
- **行銷策略** - 市場分析、STP 分析、4P 行銷組合、執行方式、預算與效益
- **目標設定** - SMART 分析框架與目標追蹤
- **聯絡我們** - 主辦單位與預算明細

## 🚀 技術棧

- **前端框架**: React 19 + TypeScript
- **構建工具**: Vite 8
- **樣式**: CSS3 + 響應式設計
- **部署**: GitHub Pages

## 📦 安裝與運行

### 前置需求
- Node.js 18+
- pnpm 8+

### 本地開發

```bash
# 安裝依賴
pnpm install

# 啟動開發伺服器
pnpm dev

# 構建生產版本
pnpm build

# 預覽生產版本
pnpm preview
```

## 🌐 線上訪問

- **GitHub Pages**: https://wenyihong0802-hash.github.io/ntue-bottlecap-baseball/

## 📊 企劃內容概覽

### 活動基本資訊
- **時間**: 2026 年 5 月中旬（週末），為期兩天
- **地點**: 國立台北教育大學室內體育館
- **隊伍**: 15 支系際隊伍
- **預算**: NT$23,500

### 賽制設計
- **隊伍編制**: 每隊 5 人先發（投手、捕手、野手 x2、指定打擊）
- **比賽制度**: 分組預賽（5 組循環賽）→ 8 強單敗淘汰決賽
- **比賽時間**: 6 局制

### 行銷策略
- **目標市場**: 各系系學會、一般學生、新生
- **定位**: 校內最具包容性、最低門檻的系際運動盛事
- **推廣方式**: 廣告宣傳、公關活動、口碑行銷、事件行銷、內容行銷

### SMART 目標
1. 提高參賽隊伍數（目標 15 支隊伍、75 名運動員）
2. 提高觀眾參與人數（目標 200-300 人）
3. 提高學生滿意度（目標 4.0/5.0 以上）
4. 提高校園品牌知名度（目標 60% 認知率）
5. 促進系際交流與凝聚力（100% 系所參賽）

## 💰 預算分配

| 項目 | 金額 |
|:---|:---|
| 器材費用 | NT$2,000 |
| 場地佈置 | NT$1,500 |
| 帳篷、座椅租賃 | NT$1,500 |
| 獎金與獎品 | NT$9,000 |
| 文宣與印刷 | NT$2,000 |
| 行政與雜支 | NT$3,000 |
| **總計** | **NT$23,500** |

## 📝 文件結構

```
ntue-bottlecap-baseball/
├── src/
│   ├── App.tsx          # 主應用元件
│   ├── App.css          # 樣式檔案
│   ├── main.tsx         # 入口點
│   └── index.css        # 全局樣式
├── public/
│   └── favicon.svg      # 網站圖標
├── dist/                # 生產構建輸出
├── .github/
│   └── workflows/
│       └── deploy.yml   # GitHub Actions 部署工作流程
├── vite.config.ts       # Vite 配置
├── tsconfig.json        # TypeScript 配置
├── package.json         # 項目依賴
└── README.md            # 本檔案
```

## 🔧 部署說明

### GitHub Pages 部署

1. **Fork 或 Clone 本倉庫**
   ```bash
   git clone https://github.com/wenyihong0802-hash/ntue-bottlecap-baseball.git
   cd ntue-bottlecap-baseball
   ```

2. **推送到 GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

3. **啟用 GitHub Pages**
   - 進入倉庫設定 (Settings)
   - 找到 "Pages" 選項
   - 選擇 "Deploy from a branch"
   - 選擇 "gh-pages" 分支
   - 保存設定

4. **自動部署**
   - GitHub Actions 會自動構建並部署
   - 部署完成後，網站將在以下地址可用：
     ```
     https://wenyihong0802-hash.github.io/ntue-bottlecap-baseball/
     ```

## 📱 響應式設計

網站完全支援各種裝置：
- 🖥️ 桌面電腦 (1920px+)
- 💻 平板電腦 (768px - 1024px)
- 📱 手機 (320px - 767px)

## 🎨 設計特色

- 現代化的配色方案（紅色主色、藍色次色、綠色強調色）
- 流暢的頁面轉換動畫
- 清晰的資訊架構與導航
- 優化的性能與載入速度
- 無障礙設計考慮

## 📞 聯絡方式

**主辦單位**: 國立台北教育大學學生會
**聯絡信箱**: [待填寫]
**聯絡電話**: [待填寫]

## 📄 授權

本專案由 Manus AI 為國立台北教育大學設計。

## 🤝 貢獻

歡迎提交 Issue 和 Pull Request 來改進本專案。

---

**最後更新**: 2026 年 5 月
**版本**: 1.0.0
