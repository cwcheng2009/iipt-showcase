/* 互動裝置與表演科技 2026 期末展資料 / IIPT 2026 showcase data
 * 新增年份或課程的方法見 data/courses.js / see data/courses.js to add a year or a course
 */
IIPT.register({
  course: "iipt",
  year: 2026,
  edition: { zh: "第一屆紀錄", en: "Edition 01" },
  theme: { zh: "手勢・聲音・光", en: "Gesture · Voice · Light" },
  intro: {
    zh: "八組學生以攝影機、聲音、手勢與實體裝置，把夜市、馬祖、祝福、記憶與陪伴轉譯為可以親身參與的互動體驗。沒有按鈕，也不需要說明書：舉起手、說出一句話，作品就會回應你。",
    en: "Eight student teams turn night markets, Matsu, blessings, memories and companionship into experiences you take part in, using cameras, voice, gestures and physical objects. No buttons, no manuals: raise a hand or say a word, and the work answers back."
  },
  promo: { youtube: "IDbF3CWiF2M" },
  posters: [
    { src: "assets/2026/poster-zh.jpg", label: { zh: "中文海報", en: "Chinese poster" } },
    { src: "assets/2026/poster-en.jpg", label: { zh: "英文海報", en: "English poster" } }
  ],
  event: {
    start: "2026-12-22T13:10:00+08:00",
    end: "2026-12-22T14:30:00+08:00",
    dateText: { zh: "2026 年 12 月 22 日（週二）13:10 – 14:30", en: "Tue, 22 Dec 2026 · 13:10 – 14:30" },
    venue: { zh: "國立臺北科技大學 光華館 400 教室", en: "Room 400, Guanghua Building, National Taipei University of Technology" },
    map: "https://www.google.com/maps/search/?api=1&query=%E5%9C%8B%E7%AB%8B%E8%87%BA%E5%8C%97%E7%A7%91%E6%8A%80%E5%A4%A7%E5%AD%B8%E5%85%89%E8%8F%AF%E9%A4%A8",
    free: { zh: "免費入場・歡迎親自體驗", en: "Free admission · Come and play" },
    radar: "NTUT\n光華館 400"
  },
  tags: {
    gesture: { zh: "手勢", en: "Gesture" },
    voice: { zh: "聲音", en: "Voice" },
    touch: { zh: "觸控繪圖", en: "Touch & Draw" },
    object: { zh: "實體物件", en: "Physical Object" },
    multi: { zh: "雙人協作", en: "Two Players" },
    game: { zh: "遊戲", en: "Game" },
    culture: { zh: "在地文化", en: "Local Culture" }
  },
  works: [
    {
      id: "g1",
      group: 1,
      title: { zh: "好呷好啉", en: "Hó-jiah Hó-lim" },
      sub: { zh: "hó-jiah hó-lim・夜市雙人料理遊戲", en: "A two-player night-market cooking game" },
      image: "assets/2026/works/g1.jpg",
      video: "1e2DXN0YbrSjAhX3q0PBKZPP5t-c4uVbd",
      tags: ["gesture", "multi", "game", "culture"],
      tech: ["Webcam", "Hand Tracking"],
      color: "#ff4fa3",
      members: [
        { zh: "Soraya Radarit", en: "Soraya Radarit" },
        { zh: "Caryn Aurelie Djuwana", en: "Caryn Aurelie Djuwana" },
        { zh: "Waritsara Aunpikun", en: "Waritsara Aunpikun" }
      ],
      desc: {
        zh: "《好呷好啉》是一款在夜市裡玩的雙人料理遊戲，名稱是台語的「好吃、好喝」，就像我們稱讚一間心愛小攤時會說的話。作品布置成一座小吃攤，邀請兩位參觀者（常常是彼此陌生的人，也常是觀光客）一起做出一道台灣夜市經典。這裡沒有東西要拿、也沒有按鈕要按：攝影機讀取雙手，五個簡單手勢就能化為鍋裡的滋滋聲。玩家可從蚵仔煎、珍珠奶茶、胡椒餅、臭豆腐、蔥抓餅與滷肉飯六道料理中挑選，接著一步步完成食譜，有時要同步做出相同動作，有時要分工合作，讓料理變成兩人之間的小小對話。\n\n這件作品的目的不只是娛樂，而是分享台灣的飲食文化。料理完成後，「你知道嗎？」小卡會介紹這道菜是什麼、為什麼大家喜歡它；參觀者還能帶走一張紀念圖，並被鼓勵到附近攤位品嚐真正的料理。遊戲沒有計時、沒有分數，也不會失敗，任何年齡、語言或廚藝的人都能參與。觀光客離開時，會知道一道夜市美食怎麼做，也多了一個去吃吃看的好理由。",
        en: "Hó-jiah Hó-lim is a two-player cooking game for the night market. Its name is Taiwanese for \"good to eat, good to drink\", the sort of thing you say about a street stall you love. Set up like a food stall, it invites two visitors, often strangers and often tourists, to cook a Taiwanese night-market classic together. There is nothing to hold or press. A webcam reads their hands, and five simple gestures turn into the sizzle. Players choose from six dishes: oyster omelette, bubble milk tea, pepper bun, stinky tofu, scallion pancake and braised pork rice. Then they work through each recipe step by step, either making the same move in sync or splitting the jobs, so cooking becomes a small conversation between two people.\n\nThe installation is built to share Taiwanese food culture, not just to entertain. When the dish is finished, a short \"Did you know?\" note explains what it is and why people love it. Visitors then get a take-home picture and a nudge to find the real dish at the stalls around them. The game has no timer, no score and no way to fail, so it works for any age, language or cooking skill. Tourists leave knowing how a night-market favorite is made, and with a good reason to go and taste it."
      }
    },
    {
      id: "g2",
      group: 2,
      title: { zh: "思念的浮力", en: "The Buoyancy of Longing" },
      sub: { zh: "馬祖・藍眼淚・閩東語祝福", en: "Matsu · Blue Tears · Eastern Min blessings" },
      image: "assets/2026/works/g2.jpg",
      video: "1QC2IL_Ysv1nbwi79Z4XnVvFVuiVzUzgQ",
      tags: ["gesture", "culture"],
      tech: ["Camera", "Gesture Detection", "Particles"],
      color: "#3fb6ff",
      members: [
        { zh: "胡哲嚴", en: "胡哲嚴" },
        { zh: "詹心慈", en: "詹心慈" },
        { zh: "麥貴嘉", en: "麥貴嘉" }
      ],
      desc: {
        zh: "《思念的浮力》取材自馬祖的三個元素：心戰氣球、藍眼淚與閩東語。過去用來越過台灣海峽運送物資與訊息的氣球，在這裡轉化為承載個人思念與在地祝福的容器。藍色光芒與細緻的粒子喚起夜裡海面浮現的藍眼淚，六句閩東語祝福則在氣球上逐漸成形。\n\n參觀者走近作品、選擇一句祝福，等它在氣球表面聚集。接著雙手做出捧起的手勢，當攝影機偵測到手勢，祝福便化為光的粒子飄向遠方。揮手既是道別也是問候，讓參觀者把思念送出去，同時收下來自島嶼的祝福。透過光、身體互動與語言，作品邀請返鄉的島民與初次造訪的旅人認識馬祖的歷史、海洋記憶與語言文化，並把一份祝福帶回心裡。",
        en: "The Buoyancy of Longing draws upon three elements of Matsu: propaganda balloons, Blue Tears, and the Eastern Min language. Balloons once used to carry supplies and messages across the Taiwan Strait are transformed into vessels for personal longing and local blessings. Blue light and delicate particles evoke the glow of Blue Tears emerging from the sea at night, while six Eastern Min blessings gradually take shape on the balloons.\n\nVisitors approach the installation, select a blessing, and wait for it to gather on the balloon's surface. They then hold out both hands in a cupping gesture. Once the camera detects the gesture, the blessing dissolves into particles of light and drifts into the distance. A wave can signify both farewell and greeting, allowing visitors to send their longing outward while receiving a blessing from the island. Through light, bodily interaction, and language, the work invites returning islanders and first-time visitors to encounter Matsu's history, maritime memory, and linguistic culture, and to carry a blessing home in their hearts."
      }
    },
    {
      id: "g3",
      group: 3,
      title: { zh: "向天空低語", en: "Whispers to the Sky" },
      sub: { zh: "說出願望，舉手放飛", en: "Speak a wish, raise a hand, let it rise" },
      image: "assets/2026/works/g3.jpg",
      video: "1x93pmqsp1P9JWbNrFtzGFONR6rasczEW",
      tags: ["voice", "gesture", "culture"],
      tech: ["Voice Input", "Hand Tracking"],
      color: "#ffb547",
      members: [
        { zh: "Joceline Nathania", en: "Joceline Nathania" },
        { zh: "Annas Yudistira Saputra", en: "Annas Yudistira Saputra" },
        { zh: "Win Lae Lae Phyo", en: "Win Lae Lae Phyo" }
      ],
      desc: {
        zh: "願望在被心說出之前總是沉默的，直到你的手為它裝上翅膀。\n\n在許多文化中，人們把天燈放上夜空，讓它帶著言語無法承載的希望飛遠。這件裝置把古老的儀式轉化為一個共享的數位時刻：邀請參觀者說出願望、點亮它，然後放手。我們想提醒你，希望是可以一起放飛的。\n\n參觀者輕聲說出願望，舉起手將它釋放，看著它升上大家共享的天空。",
        en: "A wish stays silent until your heart gives it a voice, and your hands give it wings.\n\nAcross cultures, people have released lanterns into the night sky to carry their hopes beyond words. This installation turns that ancient ritual into a shared digital moment, inviting visitors to speak a wish, light it up, and let it go. We want to remind you that hope is something we can release together.\n\nVisitors whisper a wish, raise a hand to release it, and watch it rise into a shared sky."
      }
    },
    {
      id: "g4",
      group: 4,
      title: { zh: "漆黑聖誕夜", en: "Pitch-Dark Christmas Night" },
      sub: { zh: "用手當手電筒的互動故事遊戲", en: "A story game where your palm is the flashlight" },
      image: "assets/2026/works/g4.jpg",
      video: "",
      tags: ["gesture", "game"],
      tech: ["MediaPipe", "TouchDesigner"],
      color: "#ff5a4f",
      members: [
        { zh: "徐筠儒", en: "徐筠儒" },
        { zh: "黎芷菱", en: "黎芷菱" },
        { zh: "林峻彣", en: "林峻彣" }
      ],
      desc: {
        zh: "《漆黑聖誕夜》是一款結合手勢互動、探索與音樂創作的互動故事遊戲。平安夜裡，玩家化身一個好奇的孩子，偷偷溜下樓，在一片漆黑中尋找藏起來的禮物。作品以 MediaPipe 手部追蹤結合 TouchDesigner，玩家不需任何控制器，只用自然的手勢就能操控整段體驗：張開手掌就是手電筒，探索不同房間；握拳就能拆開禮物。三個互動場景、50 份獨特插畫禮物，讓每次遊玩都有不同驚喜。收集五份禮物後，它們各自的聲音會組合成一首專屬的聖誕歌，玩家還能用手指親自演奏。透過有趣的互動、復古插畫風格與音樂回饋，這件作品把簡單的聖誕冒險變成沉浸又富創造力的互動體驗。",
        en: "Pitch-Dark Christmas Night is an interactive storytelling game that combines gesture-based interaction, exploration, and musical creation. On Christmas Eve, players take on the role of a curious child who secretly sneaks downstairs to search for hidden presents in complete darkness. Using MediaPipe hand tracking integrated with TouchDesigner, players can control the entire experience through natural hand gestures without physical controllers. They use their palms as a virtual flashlight, explore different rooms, and make a fist to unwrap presents. With three interactive environments and 50 uniquely illustrated gifts, each playthrough offers different surprises. After collecting five gifts, their individual sounds are combined into a personalized Christmas song, which players can perform using their fingers. Through playful interactions, retro-style illustrations, and musical feedback, this project transforms a simple Christmas adventure into an immersive and creative interactive experience."
      }
    },
    {
      id: "g5",
      group: 5,
      title: { zh: "影格之塔", en: "Tower of Frames" },
      sub: { zh: "人生十章的互動影音裝置", en: "An audiovisual journey through ten chapters of life" },
      image: "assets/2026/works/g5.jpg",
      video: "1xBnXRg-0WSZaVv-qEOTBY1N75e7Ky6v4",
      tags: ["object", "culture"],
      tech: ["Physical Lantern", "Audiovisual"],
      color: "#c58bff",
      members: [
        { zh: "武鴻麟", en: "武鴻麟" },
        { zh: "I Ketut Suaryana", en: "I Ketut Suaryana" },
        { zh: "Sergio Brancato", en: "Sergio Brancato" }
      ],
      desc: {
        zh: "《影格之塔》是一件互動影音裝置，探索人生旅程的十個章節。參觀者手持一盞實體燈籠作為引導，透過藝術、音樂與旁白，發掘回憶、隱藏的故事與多元的文化表現。高塔最後會化為一朵互動蓮花，邀請參觀者成為表演者，創造屬於自己的影音表現。\n\n儘管我們在文化、身分與經驗上各有不同，我們擁有共同的人性。\n\n許多回憶，許多聲音，同一道光。",
        en: "Tower of Frames is an interactive audiovisual installation exploring the human journey through ten chapters of life. Guided by a physical lantern, visitors discover memories, hidden stories and diverse cultural expressions through art, music and narration. The tower eventually transforms into an interactive lotus, inviting visitors to become performers and create their own audiovisual expressions.\n\nDespite our differences in culture, identity and experience, we share a common humanity.\n\nMany memories. Many voices. One light."
      }
    },
    {
      id: "g6",
      group: 6,
      title: { zh: "喜卷", en: "A Scroll of Blessings" },
      sub: { zh: "用聲音推動的婚禮祝福牆", en: "A wedding blessing wall driven by your voice" },
      image: "assets/2026/works/g6.jpg",
      video: "1HtegKu2Y6WHTAjvTMqTobkxgPlF_6pu4",
      tags: ["voice", "culture"],
      tech: ["Voice Volume", "Projection"],
      color: "#ff3b3b",
      members: [
        { zh: "楊善宇", en: "楊善宇" },
        { zh: "王善莉", en: "王善莉" },
        { zh: "李佳蓁", en: "李佳蓁" }
      ],
      desc: {
        zh: "《喜卷》是一面互動婚禮祝福牆，讓賓客的聲音成為慶典的一部分。作品靈感來自中國傳統卷軸畫，邀請參觀者走進一圈光中，一個迷你的婚禮世界便在牆上展開：燈籠映照的水鄉、拱形石橋，以及盛大的喜堂。\n\n大聲說出祝福，就能推動迎親隊伍走過石橋：聲音越大，花轎就越快抵達喜堂。新人抵達並鞠躬答謝後，參觀者可以拍下紀念照，而他們的祝福會化為一盞河燈，留在卷軸中漂浮，與先前賓客留下的燈火相伴。",
        en: "A Scroll of Blessings is an interactive wedding blessing wall that turns a guest's voice into part of the celebration. Inspired by traditional Chinese scroll painting, the installation invites visitors to step into a circle of light, where a miniature wedding world unfurls across the wall: lantern-lit water towns, an arched stone bridge, and a grand wedding hall.\n\nSpeaking a blessing aloud drives the wedding procession across the bridge: the louder the voice, the faster the palanquin moves toward the hall. When the couple arrives and bows in thanks, visitors take a keepsake photo, and their blessing transforms into a river lantern that remains floating in the scroll, joining the lanterns left by previous guests."
      }
    },
    {
      id: "g7",
      group: 7,
      title: { zh: "情緒魚——餘溫的迴響", en: "Emotion Fish — Echoes of Lingering Warmth" },
      sub: { zh: "把說不出口的感受畫成一條魚", en: "Turn a feeling you can't put into words into a fish" },
      image: "assets/2026/works/g7.jpg",
      video: "1Z9zeA4n5jA2L__SY6FWTinJn_wjKlPBE",
      tags: ["touch", "voice"],
      tech: ["TouchDesigner", "Three.js", "Plugdata"],
      color: "#3fffd2",
      members: [
        { zh: "曾葦婷", en: "曾葦婷" },
        { zh: "林俊成", en: "林俊成" },
        { zh: "陳佳豪", en: "陳佳豪" }
      ],
      desc: {
        zh: "把一種說不出口的感受，變成一條魚。參觀者在平板上選擇一種情緒，在魚的輪廓裡作畫，再把它送上投影牆。在深海中，他們要大聲念出八句肯定語，例如「我是善良的」、「我是被愛的」。每正確念出一句，自己的魚就前進一些，並釋放一條先前參觀者畫的魚。八句都念完後，魚會游進一片發光的珊瑚礁，其他魚游來迎接，並把參觀者的畫重新繪成一道謎語的答案。參觀者掃描 QR code 就能帶走紀念照，而他們的魚會留在珊瑚礁裡，迎接下一位來訪的人。以 TouchDesigner、Three.js 與 Plugdata 製作。",
        en: "Turn a feeling you can't put into words into a fish. On a tablet, visitors pick an emotion, draw inside a fish, and send it onto the projection wall. In the deep sea they read eight affirmations aloud, such as \"I am kind\" and \"I am loved.\" Each line they read correctly moves their fish forward and frees a fish drawn by an earlier visitor. When all eight are read, the fish swims into a glowing coral reef, where the other fish welcome it and redraw the visitor's drawing as the answer to a riddle. Visitors scan a QR code to take home a keepsake photo, and their fish stays in the reef to greet the next person. Built with TouchDesigner, Three.js, and Plugdata."
      }
    },
    {
      id: "g8",
      group: 8,
      title: { zh: "玩耍時光", en: "Playtime" },
      sub: { zh: "拉開拉門，陪她玩到睡著", en: "Slide the doors open and play until she sleeps" },
      image: "assets/2026/works/g8.jpg",
      video: "10uLcGZf8GekdwuMiNKcPRuHcwzgCyFeS",
      tags: ["gesture", "game"],
      tech: ["Unity", "TouchDesigner", "Hand Tracking"],
      color: "#7da2ff",
      members: [
        { zh: "蔡柏祥", en: "蔡柏祥" }
      ],
      desc: {
        zh: "一對拉門後面，住著一個永遠玩不膩的女孩。張開手把門推開，她早已在等你，舉著一隻藍色小精靈揮手，邀你一起玩。\n\n用指尖碰一下精靈把它拿走，遊戲就開始了。她蹲下、盯著、一次又一次撲過來想抓住它。你唯一的任務就是讓精靈不停移動，在最後一刻溜走。她每撲一次都會消耗一點體力，顯示在畫面上方的能量條。體力用完時，她會蜷起身子沉沉睡去，畫面則顯示你們一起玩了多久。\n\n沒有需要閱讀的規則，也沒有錯誤的玩法。動態手勢提示會告訴你該怎麼做，無論年齡或語言，任何人都能加入。作品以 Unity 與 TouchDesigner 製作：Unity 讓角色與她的家活起來，TouchDesigner 則透過攝影機追蹤參觀者的手，並加上即時視覺效果。這件作品談的是一種簡單的關心：把時間與注意力交給一個人，直到他開心地玩累了。",
        en: "Behind a pair of sliding doors lives a girl who never wants to stop playing. Open your hand and push the doors apart, and she is already waiting for you, holding up a small blue spirit and waving, asking you to play.\n\nTouch the spirit with your fingertip to take it, and the game begins. She crouches, watches, and pounces again and again, trying to catch it. Your only job is to keep it moving and slip away at the last moment. Every leap uses up a little of her energy, shown by the bar at the top of the screen. When her energy runs out, she curls up and drifts off to sleep, and the screen shows how long the two of you played together.\n\nThere are no rules to read and no wrong way to play. Animated hand gestures show what to do, so anyone can join in, whatever their age or language. The work is built in Unity and TouchDesigner. Unity brings the character and her home to life, while TouchDesigner tracks the visitor's hand through a camera and adds real-time visual effects. The work is about a simple kind of care: giving someone your time and attention until they are happily tired out."
      }
    }
  ]
});
