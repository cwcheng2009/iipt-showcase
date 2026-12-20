/* 數位音樂與聲音設計 2026 期末展演資料 / DMSD 2026 final performance data
 * 作品依演出順序排列；order＝演出順序，group＝組別，slot＝演出時段。
 * Works are in running order; order = running order, group = team number, slot = time slot.
 * 本課只顯示中文（見 data/courses.js 的 langs），en 欄位目前不會顯示 / this course is Chinese-only; en fields are not shown.
 * 可加上 desc: { zh, en } 作品介紹、image 圖片、video（Google Drive 檔案 ID）。
 */
IIPT.register({
  "course": "dmsd",
  "year": 2026,
  "edition": {
    "zh": "現場展演",
    "en": "Live on Stage"
  },
  "theme": {
    "zh": "聲音・互動・舞台",
    "en": "Sound · Interaction · Stage"
  },
  "intro": {
    "zh": "十一組學生站上舞台，用歌聲、鍵盤與身體驅動即時影像：聲音偵測讓畫面隨演唱起伏，攝影機與手勢辨識把動作變成聲音。當聲音遇見互動，舞台成為即時創作的現場。",
    "en": "Eleven student teams take the stage and drive live visuals with their voices, keyboards and bodies. Sound detection makes the images rise and fall with the singing, while cameras and gesture recognition turn movement into sound. When sound meets interaction, the stage becomes a place of live creation."
  },
  "heroImage": "assets/dmsd-2026/hero.jpg",
  "posters": [
    {
      "src": "assets/dmsd-2026/poster-zh.jpg",
      "label": {
        "zh": "中文海報",
        "en": "Chinese poster"
      }
    }
  ],
  "event": {
    "start": "2026-12-21T13:10:00+08:00",
    "end": "2026-12-21T16:00:00+08:00",
    "dateText": {
      "zh": "2026 年 12 月 21 日（週一）13:10 – 16:00",
      "en": "Mon, 21 Dec 2026 · 13:10 – 16:00"
    },
    "venue": {
      "zh": "國立臺北科技大學",
      "en": "National Taipei University of Technology"
    },
    "map": "https://www.google.com/maps/search/?api=1&query=%E5%9C%8B%E7%AB%8B%E8%87%BA%E5%8C%97%E7%A7%91%E6%8A%80%E5%A4%A7%E5%AD%B8",
    "free": {
      "zh": "每組 12 分鐘・歡迎蒞臨觀賞",
      "en": "12 minutes per team · Everyone welcome"
    },
    "radar": "NTUT\n13:10"
  },
  "breaks": [
    {
      "after": 6,
      "time": "14:22–14:32",
      "label": {
        "zh": "中場休息",
        "en": "Intermission"
      }
    }
  ],
  "ui": {
    "zh": {
      "noVideo": "演出影像將於展演後上線",
      "worksSub": "依演出順序排列，點開看演出形式與組員",
      "noDesc": "作品介紹即將上線"
    },
    "en": {
      "noVideo": "Performance video coming after the show",
      "worksSub": "Listed in running order. Open a card for the format and the team.",
      "noDesc": "Description coming soon"
    }
  },
  "tags": {
    "sing": {
      "zh": "演唱",
      "en": "Live Vocals"
    },
    "projection": {
      "zh": "互動投影",
      "en": "Interactive Projection"
    },
    "voicefx": {
      "zh": "變聲",
      "en": "Voice FX"
    },
    "sound": {
      "zh": "聲音互動",
      "en": "Sound Interaction"
    },
    "vision": {
      "zh": "影像偵測",
      "en": "Camera Detection"
    },
    "gesture": {
      "zh": "手勢辨識",
      "en": "Gesture Recognition"
    },
    "keys": {
      "zh": "鍵盤演奏",
      "en": "Keyboard"
    }
  },
  "works": [
    {
      "id": "p01",
      "order": 1,
      "group": 1,
      "slot": "13:10–13:22",
      "title": {
        "zh": "釣起芒果的橋",
        "en": "The Bridge That Hooked a Mango"
      },
      "sub": {
        "zh": "演唱＋互動投影",
        "en": "Live vocals + interactive projection"
      },
      "image": "",
      "video": "",
      "tags": [
        "sing",
        "projection"
      ],
      "tech": [],
      "color": "#4fd8ff",
      "members": [
        {
          "zh": "林志威",
          "en": "林志威"
        },
        {
          "zh": "穆毅誠",
          "en": "穆毅誠"
        },
        {
          "zh": "蔡侑廷",
          "en": "蔡侑廷"
        },
        {
          "zh": "邱冠勛",
          "en": "邱冠勛"
        }
      ]
    },
    {
      "id": "p02",
      "order": 2,
      "group": 2,
      "slot": "13:22–13:34",
      "title": {
        "zh": "Metamorphosis",
        "en": "Metamorphosis"
      },
      "sub": {
        "zh": "演唱＋互動投影",
        "en": "Live vocals + interactive projection"
      },
      "image": "",
      "video": "",
      "tags": [
        "sing",
        "projection"
      ],
      "tech": [],
      "color": "#b86bff",
      "members": [
        {
          "zh": "洪偉翔",
          "en": "洪偉翔"
        },
        {
          "zh": "曾喬安",
          "en": "曾喬安"
        }
      ]
    },
    {
      "id": "p03",
      "order": 3,
      "group": 10,
      "slot": "13:34–13:46",
      "title": {
        "zh": "FE!N",
        "en": "FE!N"
      },
      "sub": {
        "zh": "演唱＋互動投影",
        "en": "Live vocals + interactive projection"
      },
      "image": "",
      "video": "",
      "tags": [
        "sing",
        "projection"
      ],
      "tech": [],
      "color": "#6f7dff",
      "members": [
        {
          "zh": "李依靜",
          "en": "李依靜"
        },
        {
          "zh": "陳正宏",
          "en": "陳正宏"
        },
        {
          "zh": "曾凱嘉",
          "en": "曾凱嘉"
        },
        {
          "zh": "趙冠翔",
          "en": "趙冠翔"
        }
      ]
    },
    {
      "id": "p04",
      "order": 4,
      "group": 11,
      "slot": "13:46–13:58",
      "title": {
        "zh": "I HATE SUNSHINE",
        "en": "I HATE SUNSHINE"
      },
      "sub": {
        "zh": "演唱＋互動投影",
        "en": "Live vocals + interactive projection"
      },
      "image": "",
      "video": "",
      "tags": [
        "sing",
        "projection"
      ],
      "tech": [],
      "color": "#ff5fd2",
      "members": [
        {
          "zh": "張庭齊",
          "en": "張庭齊"
        },
        {
          "zh": "陳盈盈",
          "en": "陳盈盈"
        },
        {
          "zh": "林妤安",
          "en": "林妤安"
        },
        {
          "zh": "張富翔",
          "en": "張富翔"
        }
      ]
    },
    {
      "id": "p05",
      "order": 5,
      "group": 7,
      "slot": "13:58–14:10",
      "title": {
        "zh": "愛愛愛",
        "en": "Love Love Love"
      },
      "sub": {
        "zh": "演唱＋變聲＋聲音偵測讓影像變化",
        "en": "Live vocals + voice effects, with sound detection driving the visuals"
      },
      "image": "",
      "video": "",
      "tags": [
        "sing",
        "voicefx",
        "sound"
      ],
      "tech": [],
      "color": "#3fe8ff",
      "members": [
        {
          "zh": "林澤宏",
          "en": "林澤宏"
        },
        {
          "zh": "陳律安",
          "en": "陳律安"
        },
        {
          "zh": "林家鳳",
          "en": "林家鳳"
        }
      ]
    },
    {
      "id": "p06",
      "order": 6,
      "group": 8,
      "slot": "14:10–14:22",
      "title": {
        "zh": "AirBand",
        "en": "AirBand"
      },
      "sub": {
        "zh": "影像偵測＋互動聲音",
        "en": "Camera detection + interactive sound"
      },
      "image": "",
      "video": "",
      "tags": [
        "vision",
        "sound"
      ],
      "tech": [],
      "color": "#9a7bff",
      "members": [
        {
          "zh": "李姿儀",
          "en": "李姿儀"
        },
        {
          "zh": "郭品伸",
          "en": "郭品伸"
        },
        {
          "zh": "蔡宜紋",
          "en": "蔡宜紋"
        }
      ]
    },
    {
      "id": "p07",
      "order": 7,
      "group": 12,
      "slot": "14:32–14:44",
      "title": {
        "zh": "星生",
        "en": "Star-Born"
      },
      "sub": {
        "zh": "影像偵測＋互動聲音",
        "en": "Camera detection + interactive sound"
      },
      "image": "",
      "video": "",
      "tags": [
        "vision",
        "sound"
      ],
      "tech": [],
      "color": "#5fa8ff",
      "members": [
        {
          "zh": "伍晨妘",
          "en": "伍晨妘"
        },
        {
          "zh": "楊竣傑",
          "en": "楊竣傑"
        },
        {
          "zh": "楊永禧",
          "en": "楊永禧"
        },
        {
          "zh": "陳复任",
          "en": "陳复任"
        }
      ]
    },
    {
      "id": "p08",
      "order": 8,
      "group": 6,
      "slot": "14:44–14:56",
      "title": {
        "zh": "鏡面の波",
        "en": "Waves on the Mirror"
      },
      "sub": {
        "zh": "鍵盤演奏＋預錄人聲翻唱＋聲音互動投影",
        "en": "Live keyboard + pre-recorded vocal cover + sound-reactive projection"
      },
      "image": "",
      "video": "",
      "tags": [
        "keys",
        "sound",
        "projection"
      ],
      "tech": [],
      "color": "#e07bff",
      "members": [
        {
          "zh": "林昊辰",
          "en": "林昊辰"
        },
        {
          "zh": "陳宥薰",
          "en": "陳宥薰"
        },
        {
          "zh": "王以太",
          "en": "王以太"
        }
      ]
    },
    {
      "id": "p09",
      "order": 9,
      "group": 5,
      "slot": "14:56–15:08",
      "title": {
        "zh": "拾音",
        "en": "Gathering Sound"
      },
      "sub": {
        "zh": "演唱＋互動投影：影像偵測與手勢辨識拾音",
        "en": "Live vocals + interactive projection: camera and gesture recognition pick up sound"
      },
      "image": "",
      "video": "",
      "tags": [
        "sing",
        "projection",
        "vision",
        "gesture"
      ],
      "tech": [],
      "color": "#4ff0d0",
      "members": [
        {
          "zh": "紀兆淩",
          "en": "紀兆淩"
        },
        {
          "zh": "李妍慧",
          "en": "李妍慧"
        },
        {
          "zh": "謝珮貽",
          "en": "謝珮貽"
        }
      ]
    },
    {
      "id": "p10",
      "order": 10,
      "group": 9,
      "slot": "15:08–15:20",
      "title": {
        "zh": "深夜訊號",
        "en": "Late-Night Signal"
      },
      "sub": {
        "zh": "影像＋聲音互動",
        "en": "Interactive visuals and sound"
      },
      "image": "",
      "video": "",
      "tags": [
        "sound",
        "projection"
      ],
      "tech": [],
      "color": "#7f6bff",
      "members": [
        {
          "zh": "周旻誼",
          "en": "周旻誼"
        },
        {
          "zh": "蔡承宏",
          "en": "蔡承宏"
        },
        {
          "zh": "張恩予",
          "en": "張恩予"
        },
        {
          "zh": "呂柔臻",
          "en": "呂柔臻"
        }
      ]
    },
    {
      "id": "p11",
      "order": 11,
      "group": 3,
      "slot": "15:20–15:32",
      "title": {
        "zh": "你可能不知道我是誰",
        "en": "You Might Not Know Who I Am"
      },
      "sub": {
        "zh": "演唱＋互動投影",
        "en": "Live vocals + interactive projection"
      },
      "image": "",
      "video": "",
      "tags": [
        "sing",
        "projection"
      ],
      "tech": [],
      "color": "#ff7bd0",
      "members": [
        {
          "zh": "鄭翔",
          "en": "鄭翔"
        },
        {
          "zh": "廖志賢",
          "en": "廖志賢"
        },
        {
          "zh": "王德勛",
          "en": "王德勛"
        },
        {
          "zh": "晏祥燦",
          "en": "晏祥燦"
        }
      ]
    }
  ]
});
