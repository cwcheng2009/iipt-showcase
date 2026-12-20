# 北科課程期末展演 · NTUT Course Showcases

國立臺北科技大學多門課程的歷年期末展演網站（中英對照）：目前有「數位音樂與聲音設計」與「互動裝置與表演科技」。
Bilingual (繁中 / English) archive of end-of-semester course showcases at NTUT. Home page lists the courses; each course has its own pages and yearly archive.

網址 / Routes: `#/` 課程總覽 · `#/<課程id>/<年份>` 某課某年 · `#/<課程id>/<年份>/<作品id>` 作品頁。舊網址 `#/2026/...` 會自動轉到 `#/iipt/2026/...`。

純靜態網站，不需建置，直接由 GitHub Pages 提供。Plain static site, no build step; served by GitHub Pages.

## 網站功能 / Features
- 中英切換（右上角「中 / EN」，會記住選擇）
- 粒子互動背景：滑鼠移動推開粒子、按住吸引、點擊產生漣漪；首屏粒子組成年份
- 手勢模式 ✋：用電腦攝影機與 MediaPipe 手部追蹤操作網站（食指移動游標、捏合＝點擊、捏住上下移動＝捲動）；影像只在瀏覽器內處理
- 作品卡片 3D 傾斜、依互動方式篩選、作品頁可用鍵盤 ← → 切換、ESC 返回
- 開展倒數、加入行事曆（.ics）、Google 地圖連結、示範影片嵌入（Google Drive）
- 互動音效：第一次點擊網站後自動開啟（滑過、點擊、開作品都有聲音，另有隨游標變化的環境音），右上角「♪」可靜音
- 修改 data 檔後，把 index.html 裡的 IIPT_V 數字加一，避免訪客瀏覽器讀到舊資料

## 新增課程或年份 / Adding a course or a year
1. 新課程：在 `data/courses.js` 加一個物件（`id`、`short`、`name`、`showcase`、`about`、`theme` 顏色、`years`）。
2. 每一課每一年一個資料檔：`data/<課程id>-<年份>.js`（複製現有檔案來改，例如 `data/dmsd-2026.js`）。新年份要加到該課 `years` 的最前面。
3. 圖片放在 `assets/<課程id>-<年份>/`（互動裝置 2026 沿用 `assets/2026/`）。
4. 把 index.html 裡的 `IIPT_V` 數字加一，commit 並 push，GitHub Pages 會自動更新。

每件作品的欄位 / Work fields: `id`, `group`, `title{zh,en}`, `sub{zh,en}`, `image`, `video`（Google Drive 檔案 ID，可留空）, `tags`, `tech`, `color`, `members[{zh,en}]`, `desc{zh,en}`（可省略）。
單語課程在 courses.js 加 `langs: ["zh"]`。現場演出類課程可再加 `order`（演出順序）、`slot`（時段）；年度資料可加 `breaks`（中場休息）、`heroImage`（首屏主視覺）、`ui`（覆寫介面文字）。沒有 `image` 的作品會自動產生聲波封面。

## 本機預覽 / Local preview
```
python3 -m http.server
```
