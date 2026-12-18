# 互動裝置與表演科技 期末展 · IIPT Showcase

國立臺北科技大學「互動裝置與表演科技」課程歷年期末成果展網站（中英對照）。
Bilingual (繁中 / English) archive of the final showcases of the *Interactive Installation & Performance Technology* course, NTUT.

純靜態網站，不需建置，直接由 GitHub Pages 提供。Plain static site, no build step; served by GitHub Pages.

## 網站功能 / Features
- 中英切換（右上角「中 / EN」，會記住選擇）
- 粒子互動背景：滑鼠移動推開粒子、按住吸引、點擊產生漣漪；首屏粒子組成年份
- 手勢模式 ✋：用電腦攝影機與 MediaPipe 手部追蹤操作網站（食指移動游標、捏合＝點擊、捏住上下移動＝捲動）；影像只在瀏覽器內處理
- 作品卡片 3D 傾斜、依互動方式篩選、作品頁可用鍵盤 ← → 切換、ESC 返回
- 開展倒數、加入行事曆（.ics）、Google 地圖連結、示範影片嵌入（Google Drive）
- 互動音效：第一次點擊網站後自動開啟（滑過、點擊、開作品都有聲音，另有隨游標變化的環境音），右上角「♪」可靜音
- 修改 data 檔後，把 index.html 裡的 IIPT_V 數字加一，避免訪客瀏覽器讀到舊資料

## 新增一年 / Adding a new year
1. 複製 `data/2026.js` 為 `data/2027.js`，修改年份、展覽時間地點與 `works`。
2. 作品圖片放在 `assets/2027/works/`。
3. 在 `data/years.js` 把 `2027` 加到清單最前面：`window.IIPT_YEARS = [2027, 2026];`
4. Commit 並 push，GitHub Pages 會自動更新。

每件作品的欄位 / Work fields: `id`, `group`, `title{zh,en}`, `sub{zh,en}`, `image`, `video`（Google Drive 檔案 ID，可留空）, `tags`, `tech`, `color`, `members[{zh,en}]`, `desc{zh,en}`。

## 本機預覽 / Local preview
```
python3 -m http.server
```
