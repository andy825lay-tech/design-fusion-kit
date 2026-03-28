# 決策樹：什麼類型的網站用什麼模板

## 快速診斷

### Q1: 這個網站的核心目的是什麼？

| 目的 | 建議模板 |
|------|---------|
| **品牌展示 / 說服訪客** | Hero 巨型文字 → Logo Wall → Benchmark → CTA |
| **產品介紹 / 功能展示** | Hero → Features Grid → Demo → Pricing |
| **內容編輯 / Blog / Editorial** | Hero 極簡 → 文章列表 → Sidebar → Footer |
| **電商 / 登陸頁** | Hero CTA → 產品卡片 → Social Proof → Footer |
| **工具 / SaaS 產品** | Hero 巨型 → Feature 3欄 → Benchmark → CTA → Pricing |

---

## 模板組合公式

### 公式一：Awwwards 等級官網（NEUXA 配方）

```
Hero 巨型文字（學習 Apple）
  ↓
Logo Wall（即時 Social Proof，學習 Stripe）
  ↓
Benchmark Table（技術可信度，學習 Mistral）
  ↓
Features 3欄（學習 Linear 克制美學）
  ↓
Demo Video（視覺化產品，學習 RunwayML）
  ↓
Stats 數據條（核心數據回顧）
  ↓
Vision 三卡片（品牌理念，學習 Vercel）
  ↓
CTA 大膽（學習 Stripe 直接自信）
  ↓
Footer 現代化（社群連結）
```

### 公式二：快速 Landing Page

```
Hero 巨型
  ↓
Logo Wall
  ↓
Features 3欄
  ↓
CTA
  ↓
Footer
```

### 公式三：內容型網站

```
Hero 極簡
  ↓
內容區（文章/產品展示）
  ↓
Testimonials
  ↓
CTA
  ↓
Footer
```

---

## 區塊選擇決策表

| 區塊 | 必備? | 適用場景 |
|------|-------|---------|
| Hero 巨型文字 | ✅ | 幾乎所有正式官網 |
| Logo Wall | 🟡 | 有 B2B / Social Proof 需求時 |
| Benchmark Table | 🟡 | 技術/AI/工具類產品 |
| Features Grid | ✅ | 幾乎所有正式官網 |
| Demo Video | 🟡 | 有影片/互動展示需求時 |
| Stats Bar | 🟡 | 有具體數據可展示時 |
| Vision Cards | 🟢 | 品牌故事重要時 |
| CTA | ✅ | 永遠必備 |
| Footer | ✅ | 永遠必備 |

---

## 響應式斷點

```
Mobile  < 640px  → 1欄佈局
Tablet  640-1024 → 2欄佈局
Desktop > 1024   → 3/4欄佈局
```

---

## 字階使用場景

| Token | 尺寸 | 用途 |
|-------|------|------|
| `display` | 3-6rem | Hero 主標題，頂級強調 |
| `h1` | 2.5-4.5rem | 頁面主標題 |
| `h2` | 1.75-3rem | 區塊標題 |
| `h3` | 1.25-1.75rem | 卡片標題 |
| `body` | 1rem | 正文內容 |
| `small` | 0.875rem | 說明文字/標籤 |
| `micro` | 0.75rem | Meta 訊息/版權 |
