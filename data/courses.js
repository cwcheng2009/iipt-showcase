/* 課程清單 / course list
 * 新增課程：在下面加一個物件，並建立 data/<課程id>-<年份>.js（可複製現有的檔案來改）。
 * 新增年份：在該課程的 years 最前面加上年份，並建立 data/<課程id>-<年份>.js。
 * 圖片放在 assets/<課程id>-<年份>/（互動裝置 2026 沿用舊路徑 assets/2026/）。
 *
 * To add a course: add an object below and create data/<course id>-<year>.js (copy an existing one).
 * To add a year: put it first in that course's `years` and create data/<course id>-<year>.js.
 *
 * langs: ["zh"] 表示這門課只顯示中文（不寫則中英對照）; langs: ["zh"] = Chinese only (omit for bilingual).
 * hideWorks: true 表示不顯示個別學生作品，只留海報、展演資訊與課程介紹; hideWorks: true hides the individual works.
 * theme: 主色 c1 / 輔色 c2 / 第三色 c3（粒子與按鈕顏色）; main, accent and third colour.
 */
window.IIPT_COURSES = [
  {
    id: "dmsd",
    short: "DMSD",
    name: { zh: "數位音樂與聲音設計", en: "Digital Music & Sound Design" },
    langs: ["zh"], // 中文課，只顯示中文 / taught in Chinese, shown in Chinese only
    hideWorks: true, // 不顯示個別學生作品（作品清單、作品頁、演出者）；改成 false 即恢復 / hide individual student works; set to false to show them again
    showcase: { zh: "期末展演", en: "Final Performance" },
    about: {
      zh: "「數位音樂與聲音設計」是國立臺北科技大學的課程。學生把演唱、編曲與聲音設計結合即時影像、聲音偵測與手勢辨識，讓聲音直接推動舞台上的畫面，並在學期末以現場演出發表。本網站逐年紀錄每一屆的成果。",
      en: "Digital Music & Sound Design is a course at National Taipei University of Technology. Students combine singing, arranging and sound design with real-time visuals, sound detection and gesture recognition, so that sound drives what happens on stage, and present the results in a live performance at the end of each semester. This site records every year's results."
    },
    theme: { c1: "#4fd8ff", c2: "#b86bff", c3: "#6f7dff" },
    years: [2026]
  },
  {
    id: "iipt",
    short: "IIPT",
    name: { zh: "互動裝置與表演科技", en: "Interactive Installation & Performance Technology" },
    showcase: { zh: "期末成果展", en: "Final Showcase" },
    about: {
      zh: "「互動裝置與表演科技」是國立臺北科技大學的跨領域課程。學生以感測器、攝影機、聲音與即時影像為材料，設計能讓觀眾以身體參與的作品，並在學期末公開展出。本網站逐年紀錄每一屆的成果。",
      en: "Interactive Installation & Performance Technology is an interdisciplinary course at National Taipei University of Technology. Students work with sensors, cameras, sound and real-time graphics to build pieces that audiences take part in with their bodies, and show them in a public exhibition at the end of each semester. This site records every year's results."
    },
    theme: { c1: "#3fffd2", c2: "#ff4fa3", c3: "#7da2ff" },
    years: [2026]
  }
];
