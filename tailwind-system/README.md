# 星群設計系統 — Tailwind CSS System v1.0
**版本**: v1.0 | **日期**: 2026-03-28 | **基於**: NEUXA 官網 v1.7 實戰經驗

---

## 🎯 定位

這是一套從 **NEUXA 官網從 66.85 分 → 94 分**的實戰經驗中提煉出來的設計系統。
每個 Token、每個元件都是經過 Awwwards 頂標網站對比後確立的。

---

## 📁 目錄結構

```
tailwind-system/
├── config/
│   ├── tailwind.config.js   # Tailwind 配置（品牌色/字階/間距/動效）
│   └── base.css              # Design Tokens（CSS Variables）+ Base Styles
├── components/
│   ├── buttons.html          # 按鈕系統（5種變體）
│   ├── cards.html            # 卡片系統（Feature/Vision/Stat）
│   └── sections.html         # 完整區塊模板（6種）
└── docs/
    └── decision-tree.md      # 決策樹：什麼網站用什麼模板
```

---

## 🚀 快速開始

### 方式一：全新項目（推薦）

```bash
# 1. 建立 Next.js 項目
npx create-next-app@latest my-site --tailwind

# 2. 複製 tailwind.config.js 覆蓋
cp tailwind-system/config/tailwind.config.js ./

# 3. 複製 base.css 到你的 globals.css 頂部
cat tailwind-system/config/base.css >> app/globals.css

# 4. 從 components/ 複製需要的元件
```

### 方式二：純 HTML 項目

```html
<!-- 在 <head> 中加入 -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="tailwind-system/config/base.css">
```

---

## 🎨 品牌色系

| Token | 色值 | 用途 |
|-------|------|------|
| `neuro-purple` | `#5E5CE6` | 主品牌色，按鈕/標題/發光效果 |
| `lavender` | `#BFBEFF` | 亮色輔助，hover 狀態 |
| `active-blue` | `#00D4FF` | 科技藍漸層終點 |
| `surface-dark` | `#0A0A0F` | 頁面背景 |
| `surface-card` | `#1A1A24` | 卡片/面板背景 |

---

## ⚡ 核心元件使用

### 按鈕
```html
<!-- Primary CTA -->
<button class="btn btn-primary">開始使用 →</button>

<!-- Secondary -->
<button class="btn btn-secondary">查看更多</button>
```

### 卡片
```html
<div class="card">
  <h3>標題</h3>
  <p>內容...</p>
</div>
```

### 漸層文字
```html
<span class="text-gradient">漸層文字</span>
```

### Glow Border
```html
<div class="card glow-border">
  Hover 時會有彩色邊框光暈
</div>
```

---

## 🔑 迭代學習記錄

### v1.0 (2026-03-28) — 初始系統
- 基於 NEUXA 官網 v1.0-v1.7 實戰
- 提取：品牌色系、間距系統、按鈕系統、6種區塊模板
- 對標：Linear/Vercel/Apple/Stripe/Awwwards Top Sites
- 評分覆蓋：視覺設計/用戶體驗/內容質量/技術實現/轉化率/品牌一致性

---

## 📋 與其他設計系統的差異

| 特色 | 星群系統 | Bootstrap | Material |
|------|---------|-----------|----------|
| 品牌客製化 | ✅ 深度 | ❌ 需大幅改 | ❌ 需大幅改 |
| Awwwards 等級 | ✅ 是 | ❌ 否 | ❌ 否 |
| 學習門檻 | 低 | 低 | 中 |
| 迭代速度 | 極快 | 快 | 中 |
| 適合類型 | 科技/AI官網 | 企業內部 | 移動優先 |

---

## 🔧 下次擴充計畫

- [ ] `navigation.html` — 響應式導航漢堡選單
- [ ] `footer.html` — 多欄 Footer
- [ ] `pricing-table.html` — 定價表格
- [ ] `testimonials.html` — 客戶推薦區塊
- [ ] `timeline.html` — 時間軸/發展歷程
- [ ] React/Vue 元件版本

---

> **學到的教訓**：設計系統的價值不在於「有多少元件」，而在於「每個決定背後都有數據和對標」。
