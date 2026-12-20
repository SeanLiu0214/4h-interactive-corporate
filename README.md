# 4H Interactive 企業形象官網

以原生 HTML、CSS 和 JavaScript 製作的一頁式企業官網，提供繁體中文、英文及韓文。網站呈現台灣與韓國之間的跨境商務、韓國支付方案評估與串接，以及韓國遊戲在台營運合作。企業聯絡目前使用 `bd@4hin.com` 的 Email 連結。

## 專案結構

```text
4h-interactive-corporate/
├── index.html              繁體中文官網
├── en/index.html           英文官網
├── ko/index.html           韓文官網
├── css/
│   ├── fonts.css           自託管字型宣告
│   ├── variables.css       色彩、字型、間距、圓角與陰影
│   ├── base.css            語意元素與共用樣式
│   ├── layout.css          Grid、Flexbox 與區段配置
│   ├── components.css      導覽、按鈕、卡片、流程、聯絡與頁尾
│   ├── animations.css      區塊進場與減少動畫
│   └── responsive.css      桌面、平板與手機配置
├── js/
│   ├── main.js             互動入口與年份
│   ├── navigation.js       手機導覽、區段偵測、返回頂部
│   └── animations.js       首次進場動畫
├── assets/
│   ├── fonts/              Inter、Noto Sans TC、Noto Sans KR 與授權
│   ├── icons/              線條圖示與文字 favicon
│   ├── images/             市場連結圖、合作關係圖與遊戲營運概念圖
│   └── logos/              正式品牌圖檔的保留目錄
├── data/site-config.json   公開設定參考
├── netlify.toml             靜態發布設定與 HTTP 安全標頭
├── robots.txt
├── sitemap.xml
└── README.md
```

`site-config.json` 保留發布設定參考。編輯正式文案及連結時請同步更新 HTML。圖示和圖形均為 SVG，首頁區域輪廓取自 [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) 公共領域地理資料。字型附 SIL Open Font License。新增大量文案、改公司名稱或新增語系時，請依授權更新子集，以涵蓋上線文案字元。

## 本機預覽

在專案根目錄執行，開啟 [http://localhost:3000/](http://localhost:3000/)。

```bash
python3 -m http.server 3000 --bind 127.0.0.1
```

如需模擬 Netlify 的發布目錄，可先執行 `netlify.toml` 內的 build command，再執行 `python3 -m http.server 3000 --bind 127.0.0.1 --directory dist`。Python 的本機預覽使用預設 HTTP 標頭。

## 維護方式

- **聯絡資訊**　在 `index.html`、`en/index.html` 與 `ko/index.html` 更新聯絡區、頁尾以及 Organization 結構化資料中的 Email。同步修改 `data/site-config.json` 中的 `contact`。變更 Organization 結構化資料時，依 script 內的實際文字重新計算 `netlify.toml` 中的 CSP SHA-256 雜湊。
- **LOGO**　將取得授權的透明背景檔案置於 `assets/logos/`。替換頁首及頁尾 `.brand-mark` 裡的暫用文字，保留 `.brand` 連結的無障礙名稱。圖檔需保留原始長寬比例，設定實際 `width` 和 `height`，並使用空的 `alt`，由連結提供品牌名稱。同步更新網站 favicon。
- **多語系**　繁中在 `/`、英文在 `/en/`、韓文在 `/ko/`。三版的主要文案直接寫在各自的 HTML，並共用 CSS、JavaScript 及主要圖像。變更服務或品牌文字時請同步更新三版。正式網域確認後，加入各版 canonical、相互對應的 hreflang 和 sitemap 網址。

## 商務洽詢表單保留規格

目前由「透過Email聯繫」開啟訪客的郵件程式。後續可在聯絡區 `.contact-action` 接上 Netlify Forms。啟用之前需確認正式的個資告知、隱私權內容及收件處理方式。

| 欄位 | HTML 欄位名稱 | 驗證 |
|---|---|---|
| 公司／工作室名稱 | `company` | 必填 |
| 聯絡人姓名 | `name` | 必填 |
| 電子郵件 | `email` | 必填，使用 `type="email"` |
| 聯絡電話 | `phone` | 選填，使用 `type="tel"` |
| 洽詢服務類型 | `service` | 必填。跨境金流服務、遊戲營運服務、國際商務合作、其他合作需求 |
| 合作需求說明 | `message` | 必填 |
| 個人資料蒐集及使用同意 | `consent` | 必填核取，連結正式告知內容 |

啟用時在獨立 Netlify 專案開啟表單偵測，使用具名的 HTML POST 表單、honeypot 和 Netlify 垃圾訊息過濾。各服務的 CTA 可預選洽詢類型。送出時鎖定提交按鈕並於狀態區顯示進度，待接收服務回應後顯示成功或失敗。失敗時保留欄位內容以便重試。以測試送件確認 Netlify 後台實際收錄、通知抵達、垃圾訊息保護及失敗時的行為，再將表單開放給訪客。

## Netlify 與 GitHub 部署

獨立的 [4h-interactive-corporate Netlify 專案](https://app.netlify.com/projects/4h-interactive-corporate) 已建立。原始碼由獨立的 [GitHub Repository](https://github.com/SeanLiu0214/4h-interactive-corporate) 管理。Netlify 可於需要時連結該 Repository。上線應由公司確認正式網域及發布時機。

1. 在指定的 GitHub 帳號或組織建立 `4h-interactive-corporate` Repository，將本地 `main` 推送到該新 Repository。
2. 於上方獨立 Netlify 專案的 Continuous deployment 設定連結新 Repository，使用 `main` 作為正式分支。根目錄的 `netlify.toml` 會將公開網站檔案複製到 `dist/`。
3. 在 Git 分支開啟 PR 並使用 Netlify Deploy Preview 驗證。正式分支啟用自動發布前，先確認 Netlify 專案的訪客存取權限與發布時機。
4. 正式網域與 DNS 核定後，依 Netlify Domain management 設定網域，驗證 HTTPS 憑證、重新導向、安全標頭和正式網址。

## GitHub Pages 部署

Repository 的 Pages 來源設為 GitHub Actions 後，推送至 `main` 會執行 `.github/workflows/pages.yml`。工作流程將靜態網站檔案整理到 `dist/`、發布並回傳 Pages 網址。也可從 Actions 的 Deploy GitHub Pages 工作流程手動啟動。

網站素材使用相對路徑，可從 GitHub Pages 的 Repository 子路徑載入。Netlify 的 HTTP 安全標頭由 Netlify 套用。GitHub Pages 使用自身的標頭設定。

## 功能完成清單

- [x] 繁中、英文、韓文的單頁五區與語言切換、桌面與行動導覽、服務摘要、六項跨境金流服務、四步合作流程、遊戲營運與合作聯絡。
- [x] Sticky Header、區段選取狀態、平滑錨點捲動、鍵盤行動選單、減少動畫、返回頂部、自動年份。
- [x] 靜態 HTML 文案、Open Graph 基本資料、Organization 結構化資料、favicon、robots、sitemap 檔案及安全標頭。
- [x] Email 聯絡與表單啟用規格。公開頁面只呈現可用的 Email 聯絡管道。
- [x] 獨立本地 Git 與 Netlify 專案。
- [x] 獨立 GitHub Repository 與 GitHub Pages 發布流程。
- [ ] Netlify Git 連結。
- [ ] 正式網域、Canonical、Open Graph 絕對網址與分享圖、Sitemap 絕對網址。
- [ ] 正式表單、隱私權政策、網站使用條款。

## 公司待確認資料

- 正式中文公司名稱、透明背景 LOGO 檔案、正式品牌色票及 Open Graph 分享圖。
- 對外公司地址、電話、LINE 等公開聯絡方式及商務信箱收信確認。
- 各支付方式的對外用語與實際可評估範圍，以及四項遊戲營運服務的實際提供項目。
- 正式網域、DNS 管理權限、GitHub 帳號或組織及對外上線時間。
- 表單個資蒐集告知、資料留存及處理流程、隱私權政策及網站使用條款。

## 正式上線前檢查

- [ ] 檢查經核定的公司資訊、品牌素材及服務描述。
- [ ] 用正式網域填入 canonical、`og:url`、`og:image`、`sitemap.xml` 的首頁 `<loc>` 及 `robots.txt` 的 Sitemap URL。
- [ ] 驗證 Netlify 預覽與正式站的 HTTPS、回應標頭、站點索引狀態及分享縮圖。
- [ ] 使用桌面與實機手機複核鍵盤、錨點、字型、圖像、Console、Email 收件與 Lighthouse。
- [ ] 如啟用表單，先通過實際收件、驗證、失敗處理、重複送出與防垃圾訊息檢查，再加入表單及核定的政策連結。

## 驗證結果

| Chromium 視窗 | 結果 |
|---|---|
| 1920 × 1080、1440 × 900 | 桌面導覽、雙欄主視覺與卡片配置通過 |
| 1024 × 768、768 × 1024 | 橫向與直向平板版型及各區錨點通過 |
| 390 × 844、320 × 700 | 手機版型、鍵盤選單及自動收合通過 |

六種尺寸均檢查水平溢出、錨點、標題是否被頁首遮擋、作用中導覽、返回頂部、Email 連結，以及圖片、字型與 Console。另檢查停用 JavaScript 時的行動導覽、從 `#game` 進入、一般動畫及減少動畫模式。

| 本機 Lighthouse 13 | 效能 | 無障礙 | SEO |
|---|---:|---:|---:|
| 桌面 | 100 | 100 | 100 |
| 手機 | 97 | 100 | 100 |

Lighthouse 使用本機 Chromium 驗證靜態發布內容。正式環境的網路、HTTP 標頭和索引應於 Netlify 部署後複測。
