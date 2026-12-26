/* ==========================================================================
   Central Content File — แก้ไขลิงก์ / ใส่ YouTube ID / เพิ่มบทความ Q&A ได้ที่ไฟล์นี้ไฟล์เดียว
   ========================================================================== */

const SITE_CONFIG = {
  brandTh: "ก่อนถึงวันสุดท้าย",
  brandEn: "Before the Final Day",
  // เมื่อเปิดช่อง TikTok / YouTube หรือทำ Google Form / Formspree แล้ว นำ URL จริงมาวางตรงนี้
  questionFormUrl: "", // ตัวอย่าง: "https://formspree.io/f/xxxxxxx"
  facebookThUrl: "https://www.facebook.com/beforethefinalday.th",
  facebookEnUrl: "https://www.facebook.com/beforethefinalday.en",
  tiktokThUrl: "https://www.tiktok.com/@beforethefinalday.th",
  tiktokEnUrl: "",
  youtubeThUrl: "https://www.youtube.com/@beforethefinaldayth",
  youtubeEnUrl: "",
  closingTh: "ขณะนี้คุณรู้ไหมว่า จิตของคุณเป็นกุศลหรือเป็นอกุศล?",
  closingEn: "Right now, do you know whether your mind is wholesome or unwholesome?"
};

const REFLECTIONS = [
  {
    th: "“ถ้าวันนี้เป็นวันธรรมดาวันหนึ่งที่ไม่มีโอกาสได้ซ้ำ คุณอยากใช้เวลาไปกับใคร หรือเรื่องอะไร?”",
    en: "“If today were an ordinary day you couldn't repeat, who—or what—would you give your time to?”",
    pillarTh: "เสาที่ 1 · วิถีชีวิตกับความตาย",
    pillarEn: "Pillar 01 · How Death Shapes How We Live"
  },
  {
    th: "“ต้นไม้ผลัดใบไม่ได้พ่ายแพ้ มันแค่ทำตามฤดูกาล เพื่อเก็บแรงไว้ให้สิ่งที่สำคัญได้อยู่ต่อ”",
    en: "“A tree shedding leaves isn't failing—it's simply following its season to save strength for what matters.”",
    pillarTh: "เสาที่ 3 · กฎธรรมชาติและวงจรชีวิต",
    pillarEn: "Pillar 03 · Natural Law & Cycles"
  },
  {
    th: "“ความเศร้าไม่ได้มีนาฬิกาจับเวลา เหตุการณ์คล้ายกัน แต่ชีวิตที่แต่ละคนแบกไม่เคยเหมือนกันเลย”",
    en: "“Grief doesn't have a stopwatch. Similar losses never happen inside the same life.”",
    pillarTh: "เสาที่ 2 · จิตวิทยาการสูญเสีย",
    pillarEn: "Pillar 02 · Psychology of Loss"
  },
  {
    th: "“เราไม่ได้กลัวความตายเสมอไป บางครั้งเรากลัวว่ายังไม่ได้ใช้ชีวิตในแบบของตัวเอง”",
    en: "“Maybe we don't always fear death—sometimes we fear we never truly lived our own life.”",
    pillarTh: "เสาที่ 1 · วิถีชีวิตกับความตาย",
    pillarEn: "Pillar 01 · How Death Shapes How We Live"
  },
  {
    th: "“ความไม่ถาวรไม่ได้มาเพื่อพรากความสุขไป แต่มันมาเตือนให้เราตั้งใจอยู่กับช่วงเวลานี้”",
    en: "“Impermanence doesn't come to steal joy—it reminds us to be present for it.”",
    pillarTh: "เสาที่ 3 · กฎธรรมชาติและวงจรชีวิต",
    pillarEn: "Pillar 03 · Natural Law & Cycles"
  }
];

/* คลังวิดีโอ EP.01–09 (TH & EN)
   วิธีฝังคลิป YouTube Shorts จริง: ใส่รหัส 11 ตัวท้าย URL เช่น youtubeIdTh: "dQw4w9WgXcQ" */
const EPISODES = [
  {
    ep: "EP.01",
    dateTh: "28 ธ.ค. 2026",
    dateEn: "Dec 28, 2026",
    pillar: "natural",
    pillarTh: "กฎธรรมชาติ",
    pillarEn: "Natural Law",
    hookTh: "ต้นไม้ผลัดใบไม่ใช่เพราะอ่อนแอ",
    hookEn: "Letting Go Isn't Failing",
    titleTh: "ทำไมการปล่อยวางไม่ใช่ความพ่ายแพ้",
    titleEn: "Why Letting Go Isn't Failing",
    excerptTh: "ต้นไม้ไม่ได้ทิ้งใบเพราะมันอ่อนแอ แต่มันเก็บแรงไว้ให้สิ่งที่สำคัญจริงๆ ได้อยู่ต่อ",
    excerptEn: "A tree doesn't drop its leaves out of weakness—it saves strength so the whole tree can survive.",
    scriptTh: "ลองสังเกตต้นไม้เวลาหน้าแล้งนะครับ...\nมันไม่ได้ทิ้งใบเพราะมันอ่อนแอ\nแต่มันรู้ดีว่า ถ้ายังฝืนเก็บทุกใบไว้ ทั้งต้นอาจจะไปต่อไม่ไหว\nชีวิตเราก็คล้ายกันนะครับ\nบางช่วงที่เราต้องวางงานบางอย่างลง หรือถอยจากความสัมพันธ์ที่ไปต่อไม่ได้...\nในสภาพแวดล้อมและกำลังของเราตอนนี้ มันอาจไม่ได้แปลว่าเราพ่ายแพ้เลย\nแต่มันแปลว่าเรากำลังทำตามฤดูกาล เพื่อเก็บแรงไว้ให้สิ่งที่สำคัญจริงๆ ได้อยู่ต่อครับ",
    scriptEn: "Watch a tree when the dry season comes.\nIt doesn't drop its leaves because it is weak.\nIt knows that holding onto everything could keep the whole tree from surviving.\nOur lives aren't so different.\nSometimes, stepping back from a job or a relationship that can no longer grow... doesn't mean you failed.\nGiven your energy right now, it may simply be your season to save strength for what truly matters.",
    youtubeIdTh: "dBn49bQXDyg",
    youtubeIdEn: ""
  },
  {
    ep: "EP.02",
    dateTh: "30 ธ.ค. 2026",
    dateEn: "Dec 30, 2026",
    pillar: "loss",
    pillarTh: "จิตวิทยาการสูญเสีย",
    pillarEn: "Psychology of Loss",
    hookTh: "ความเศร้าไม่ได้มีนาฬิกาจับเวลา",
    hookEn: "Grief Has No Stopwatch",
    titleTh: "ทำไมความเศร้าของแต่ละคนไม่เท่ากัน",
    titleEn: "Why Grief Has No Stopwatch",
    excerptTh: "เหตุการณ์คล้ายกัน แต่ชีวิตและภาระที่คนคนนั้นแบกอยู่ไม่เคยเหมือนกันเลย",
    excerptEn: "Similar losses never happen inside the same life. Seeing context stops us from rushing healing.",
    scriptTh: "เวลาเห็นใครสักคนเสียใจนานกว่าที่เราคิด...\nเรามักเผลอเปรียบเทียบกับเรื่องของตัวเอง ถูกไหมครับ\nจริงๆ แล้วเหตุการณ์คล้ายกัน แต่ชีวิตที่คนคนนั้นแบกอยู่ไม่เคยเหมือนกันเลยนะครับ\nบางคนกลับบ้านไป ยังเจอเก้าอี้ว่างตัวเดิมทุกเย็น\nบางคนไม่มีเวลาให้นั่งร้องไห้ เพราะพรุ่งนี้เช้าต้องตื่นไปรับผิดชอบทั้งบ้าน\nความเศร้าไม่ได้มีนาฬิกาจับเวลาครับ\nเมื่อเข้าใจบริบทของกันและกันมากขึ้น เราจะไม่รีบเร่งตัวเอง หรือใครให้หายเร็วเกินไป",
    scriptEn: "When someone stays heartbroken longer than we expect... it's easy to compare their pain with our own.\nSimilar losses never happen inside the same life.\nOne person comes home to the same empty chair every evening.\nAnother has no time to cry, because tomorrow morning a whole family depends on them.\nGrief doesn't have a stopwatch.\nWhen we see each other's real context, we stop rushing ourselves—or anyone else—to heal.",
    youtubeIdTh: "FzAzmOMcoMo",
    youtubeIdEn: ""
  },
  {
    ep: "EP.03",
    dateTh: "1 ม.ค. 2027",
    dateEn: "Jan 1, 2027",
    pillar: "mortality",
    pillarTh: "วิถีชีวิตกับความตาย",
    pillarEn: "Life & Mortality",
    hookTh: "เราไม่ได้กลัวความตายเท่าที่คิด",
    hookEn: "Maybe We Don't Fear Death",
    titleTh: "เราไม่ได้กลัวความตาย แต่กลัวไม่ได้ใช้ชีวิต",
    titleEn: "Maybe We Don't Fear Death—We Fear Not Living",
    excerptTh: "การรู้ว่าเวลามีจำกัด ไม่ได้มีไว้ทำให้เศร้า แต่ช่วยให้แยกออกว่าอะไรควรแบกต่อ",
    excerptEn: "Knowing time is finite helps us tell apart what is worth carrying and what to gently set down.",
    scriptTh: "เราอาจไม่ได้กลัวความตายมากเท่าที่เราคิดนะครับ\nหลายครั้ง สิ่งที่ทำให้ใจเรากลัวจริงๆ...\nคือกลัวว่าพอเดินมาถึงวันสุดท้ายแล้ว เราจะพบว่าเรายังไม่ได้ใช้ชีวิตในแบบของตัวเองเลย\nลองนึกภาพสัปดาห์ที่ผ่านมาดูนะครับ\nเราใช้เวลาไปเท่าไหร่กับสายตาคนอื่น... กับเรื่องที่ปีหน้าเราก็ลืมไปแล้ว\nการรู้ว่าเวลามีจำกัด ไม่ได้มีไว้ทำให้เราเศร้าครับ\nแต่มันช่วยให้เรากล้าแยกออกว่า อะไรควรแบกต่อ และอะไรที่ควรวางลง",
    scriptEn: "Maybe we don't fear death as much as we think.\nOften, what really scares us is reaching the final day and realizing we never truly lived our own life.\nThink back on this past week.\nHow much time went to worrying about other people's opinions—or things we won't even remember next year?\nKnowing time is limited isn't meant to make us sad.\nIt helps us tell apart what is worth carrying, and what we can gently set down.",
    youtubeIdTh: "KULZaSA2rok",
    youtubeIdEn: ""
  },
  {
    ep: "EP.04",
    dateTh: "4 ม.ค. 2027",
    dateEn: "Jan 4, 2027",
    pillar: "natural",
    pillarTh: "กฎธรรมชาติ",
    pillarEn: "Natural Law",
    hookTh: "แม่น้ำไม่เคยไหลย้อนกลับ",
    hookEn: "A River Never Flows Back",
    titleTh: "บทเรียนจากแม่น้ำ: อดีตไม่เคยสูญเปล่า",
    titleEn: "A River Never Flows Back: Nothing Was Wasted",
    excerptTh: "ทุกโค้งน้ำที่ผ่านมา ค่อยๆ หล่อให้เราเป็นคนที่เข้าใจชีวิตมากขึ้นในวันนี้",
    excerptEn: "Every bend behind you quietly shaped the person who understands life a little better today.",
    scriptTh: "เคยสังเกตแม่น้ำไหมครับ...\nมันไหลผ่านหิน ผ่านโค้งน้ำ ผ่านวันที่แดดแรงและฝนตก... และไม่เคยไหลย้อนกลับมาที่เดิมเลย\nชีวิตเราก็เหมือนกันนะครับ\nบางช่วงที่เราตัดสินใจพลาด หรือบางความสัมพันธ์ที่เดินต่อไปไม่ไหว...\nไม่ได้แปลว่าเวลาที่ผ่านมาทั้งหมดมันสูญเปล่าเลยครับ\nทุกโค้งน้ำที่ผ่านมามันค่อยๆ หล่อให้เราเป็นคนที่เข้าใจชีวิตมากขึ้นในวันนี้",
    scriptEn: "Have you ever watched a river?\nIt moves past stones, sharp bends, sunlight, and storms—and never once flows back.\nOur lives aren't so different.\nA choice that went wrong, or a relationship that couldn't keep going... doesn't mean those years were wasted.\nEvery bend behind you quietly shaped the person who understands life a little better today.",
    youtubeIdTh: "iavdHSoakCw",
    youtubeIdEn: ""
  },
  {
    ep: "EP.05",
    dateTh: "6 ม.ค. 2027",
    dateEn: "Jan 6, 2027",
    pillar: "loss",
    pillarTh: "จิตวิทยาการสูญเสีย",
    pillarEn: "Psychology of Loss",
    hookTh: "กลางวันเข้มแข็ง กลางคืนร้องไห้",
    hookEn: "Strong All Day, Quietly Crying",
    titleTh: "ทำไมคนที่เข้มแข็งทั้งวันจึงร้องไห้ตอนกลางคืน",
    titleEn: "Why Strong People Cry Quietly at Night",
    excerptTh: "ไม่ได้เสแสร้งหรืออ่อนแอ แค่กลางวันต้องทำหน้าที่ให้จบก่อน จึงมีพื้นที่ให้หัวใจได้รู้สึกจริง",
    excerptEn: "It doesn't mean you are weak—your day simply leaves no room to feel until duties finally stop.",
    scriptTh: "มีคนจำนวนไม่น้อยที่ตอนกลางวันดูเข้มแข็งมาก...\nยิ้มได้ คุยงานได้ แก้ปัญหาให้คนอื่นได้ทุกเรื่อง\nแต่พอปิดประตูห้องตอนกลางคืน กลับน้ำตาไหลออกมาเงียบๆ\nนั่นไม่ได้แปลว่าเขาเสแสร้งหรืออ่อนแอนะครับ\nมันแปลว่าตอนกลางวันเขาต้องทำหน้าที่ให้จบก่อน จึงจะมีพื้นที่ให้หัวใจตัวเองได้รู้สึกจริง\nถ้าคืนนี้คุณเป็นคนคนนั้น ไม่ต้องรีบเข้มแข็งก็ได้ครับ แค่ใจดีกับตัวเองบ้างก็พอ",
    scriptEn: "Some people look remarkably strong all day long.\nThey smile, finish their work, and solve everyone else's problems.\nYet the moment the room gets quiet at night, they cry in silence.\nThat doesn't mean they are faking it or weak.\nIt simply means their day leaves no room to feel—until the duties finally stop.\nIf that's you tonight, you don't have to hurry back to being strong. Just be kind to yourself.",
    youtubeIdTh: "mcS418cdu7w",
    youtubeIdEn: ""
  },
  {
    ep: "EP.06",
    dateTh: "8 ม.ค. 2027",
    dateEn: "Jan 8, 2027",
    pillar: "mortality",
    pillarTh: "วิถีชีวิตกับความตาย",
    pillarEn: "Life & Mortality",
    hookTh: "วันสุดท้ายเอาอะไรไปได้บ้าง",
    hookEn: "What Stays on the Final Day",
    titleTh: "ถึงวันสุดท้าย อะไรคือสิ่งที่อยู่กับใจเราเสมอ",
    titleEn: "What Actually Stays on the Final Day",
    excerptTh: "สิ่งที่ยังคงอยู่กับใจเราเสมอ คือความสบายใจที่เราเคยสร้าง และความอ่อนโยนที่เราเคยมอบให้ใครไว้",
    excerptEn: "What stays with the mind is the peace we cultivated—and the gentleness we offered along the way.",
    scriptTh: "เราใช้เวลาหลายสิบปีเพื่อสะสมสิ่งต่างๆ...\nทั้งของใช้ ทั้งตำแหน่ง ทั้งคำชื่นชมจากคนอื่น\nสิ่งเหล่านี้ไม่ได้ผิดเลยนะครับ มันช่วยให้ชีวิตในวันนี้เดินต่อได้ง่ายขึ้น\nแต่พอถึงวันสุดท้ายจริงๆ ไม่มีสักอย่างที่เดินข้ามประตูนั้นไปกับเราได้\nสิ่งที่ยังคงอยู่กับใจเราเสมอ คือความสบายใจที่เราเคยสร้าง และความอ่อนโยนที่เราเคยมอบให้ใครไว้",
    scriptEn: "We spend decades collecting things.\nPossessions, titles, and approval from people around us.\nNone of that is wrong—it helps today's life move a little more smoothly.\nYet on the final day, not one of those things walks through the door with us.\nWhat stays with the mind is the peace we cultivated—and the gentleness we offered along the way.",
    youtubeIdTh: "hpJhCSNC3cI",
    youtubeIdEn: ""
  },
  {
    ep: "EP.07",
    dateTh: "11 ม.ค. 2027",
    dateEn: "Jan 11, 2027",
    pillar: "natural",
    pillarTh: "กฎธรรมชาติ",
    pillarEn: "Natural Law",
    hookTh: "หลังฝนหยุด ฟ้ายังไม่สว่างทันที",
    hookEn: "After the Rain Stops",
    titleTh: "หลังฝนหยุด ใจก็ยังไม่ต้องสดใสทันที",
    titleEn: "Healing After Heavy Seasons Isn't Instant",
    excerptTh: "แค่ยังเดินต่อไปได้ และใจเบาขึ้นกว่าเมื่อวานเพียงนิดเดียว ก็เพียงพอสำหรับวันนี้แล้ว",
    excerptEn: "Being even slightly lighter than yesterday is already enough for today.",
    scriptTh: "หลังฝนหยุดตก...\nท้องฟ้าไม่ได้กลับมาสว่างใสทันทีนะครับ\nบางวันเมฆก็ยังลอยอยู่ต่ำๆ ลมยังเย็นอยู่ และแสงแดดค่อยๆ จางผ่านลงมาทีละน้อย\nใจของคนเราเวลาผ่านเรื่องหนักๆ มา ก็เหมือนกันครับ\nอย่ารีบตัดสินตัวเองว่า ทำไมวันนี้ยังไม่สดใสเหมือนคนอื่น\nแค่ยังเดินต่อไปได้ และใจเบาขึ้นกว่าเมื่อวานเพียงนิดเดียว... ก็เพียงพอสำหรับวันนี้แล้วครับ",
    scriptEn: "When the rain stops... the sky doesn't turn bright and clear right away.\nSome days the clouds still hang low, and sunlight only slips through a little at a time.\nOur hearts after heavy seasons aren't so different.\nDon't judge yourself for not feeling bright on someone else's schedule.\nBeing even slightly lighter than yesterday is already enough for today.",
    youtubeIdTh: "",
    youtubeIdEn: ""
  },
  {
    ep: "EP.08",
    dateTh: "13 ม.ค. 2027",
    dateEn: "Jan 13, 2027",
    pillar: "loss",
    pillarTh: "จิตวิทยาการสูญเสีย",
    pillarEn: "Psychology of Loss",
    hookTh: "ทำไมคำว่า “สู้ๆ นะ” ถึงฟังดูหนัก",
    hookEn: "Why \"Stay Strong\" Feels Heavy",
    titleTh: "ทำไมคำว่า “สู้ๆ นะ” ถึงหนักในวันที่หมดแรง",
    titleEn: "Why \"Stay Strong\" Feels Heavy When You're Tired",
    excerptTh: "บางครั้งการอยู่ข้างๆ แค่ประโยคธรรมดาว่า “เหนื่อยไหม นั่งพักตรงนี้ก่อนก็ได้” ก็ช่วยได้มากแล้ว",
    excerptEn: "Sometimes one quiet sentence—“You look tired. Sit here for a while”—says more than any speech.",
    scriptTh: "เคยรู้สึกไหมครับว่า คำว่า “สู้ๆ นะ”...\nในวันที่เรากำลังหมดแรงจริงๆ มันฟังดูหนักกว่าเดิม\nเพราะคนพูดอาจจะหวังดี แต่สำหรับคนที่แบกอะไรมาตลอดสัปดาห์...\nคำนั้นเหมือนบอกให้เราต้องฝืนลุกต่อ ทั้งที่ยังไม่ทันได้นั่งพักเลย\nบางครั้งการอยู่ข้างๆ ใครสักคน ไม่ต้องมีคำปลอบที่ฉลาดเลยครับ\nแค่ประโยคธรรมดาว่า “เหนื่อยไหม นั่งพักตรงนี้ก่อนก็ได้”... ก็ช่วยคลายความโดดเดี่ยวลงได้มากแล้ว",
    scriptEn: "Have you ever noticed that when you're truly exhausted, hearing \"stay strong\" feels heavier than silence?\nPeople mean well. Yet for someone carrying things all week, it sounds like a request to keep standing before you've even sat down.\nBeing beside someone doesn't require clever advice.\nSometimes one quiet sentence—\"You look tired. Sit here for a while\"—says more than any speech.",
    youtubeIdTh: "",
    youtubeIdEn: ""
  },
  {
    ep: "EP.09",
    dateTh: "15 ม.ค. 2027",
    dateEn: "Jan 15, 2027",
    pillar: "mortality",
    pillarTh: "วิถีชีวิตกับความตาย",
    pillarEn: "Life & Mortality",
    hookTh: "ทำไมเราใจร้อนกับคนที่รักที่สุด",
    hookEn: "Impatient With Those We Love",
    titleTh: "ทำไมเราถึงใจร้อนกับคนที่รักเราที่สุด",
    titleEn: "Why We Lose Patience With Those We Love Most",
    excerptTh: "ลึกๆ เราเชื่อว่าเขายังอยู่รอเราได้อีกนาน — ลองเก็บน้ำเสียงใจเย็นไว้ให้คนที่บ้านบ้างสักนิด",
    excerptEn: "Deep down we assume they'll still be waiting tomorrow. Save a quiet voice for those at home.",
    scriptTh: "เคยสังเกตไหมครับว่า...\nกับคนแปลกหน้า เรายิ้มให้ พูดเพราะ และอดทนได้ตั้งนาน\nแต่กับคนที่บ้าน กับคนที่รักเราที่สุด เรากลับเผลอใจร้อนใส่ก่อนใครเลย\nไม่ใช่เพราะเราไม่รักเขานะครับ\nแต่เป็นเพราะลึกๆ เราเชื่อว่า เขายังอยู่ตรงนั้นรอเราได้อีกนาน\nลองเก็บน้ำเสียงใจเย็นไว้ให้คนที่บ้านบ้างสักนิด... ในวันที่เขายังนั่งรับฟังเราอยู่ครับ",
    scriptEn: "Notice how easy it is to be polite, gentle, and patient with complete strangers.\nYet with the people who love us most, we lose patience first.\nIt's rarely because we stop loving them.\nIt's because deep down, we assume they'll still be waiting tomorrow.\nSave a little of that quiet voice for the people at home—while they are still here to hear it.",
    youtubeIdTh: "",
    youtubeIdEn: ""
  }
];

/* คลังบทความ Q&A แบบ Context-First (ค้นหาได้ · อัปเดตเพิ่มได้ตลอด) */
const QA_ARTICLES = [
  {
    id: "grief-meaning",
    category: "loss",
    catTh: "จิตวิทยาการสูญเสีย",
    catEn: "Psychology of Loss",
    questionTh: "กลัวการจากลา และเสียใจมากจนรู้สึกว่าตัวเองอ่อนแอ ทำอย่างไรดี?",
    questionEn: "I fear parting and grieve so deeply I feel weak. What should I do?",
    contextTh: "มุมมองบริบท: เมื่อสูญเสียหรือกลัวจะสูญเสีย เราไม่ได้มองแค่ 'เหตุการณ์' แต่มองความผูกพันและภาระความทรงจำรอบตัวคนที่กำลังเผชิญอยู่",
    contextEn: "Context Lens: Grief never happens in isolation—it lives inside daily routines, memories, and the space someone used to occupy.",
    answerTh: [
      "ความเจ็บไม่ได้แปลว่าเราอ่อนแอครับ แต่เกิดจากใจที่อยากให้สิ่งที่รักอยู่กับเราตลอดไป เป็นธรรมชาติของมนุษย์ที่ผูกพันและเห็นคุณค่าของกันและกัน",
      "ลองอนุญาตให้ตัวเองเสียใจในวันนี้ โดยไม่ต้องรีบแข็งแรงตามสายตาใคร แล้วค่อยๆ มองอย่างอ่อนโยนว่า... การที่สิ่งหนึ่งจากไป ไม่ได้แปลว่ามันไม่เคยมีคุณค่า แค่ถึงจังหวะของมันตามฤดูกาลแล้วครับ"
    ],
    answerEn: [
      "Hurting doesn't mean you're weak. It's simply what happens when the mind wishes something precious could stay forever.",
      "Give yourself room to grieve today without rushing to look strong—and remember gently that something leaving doesn't erase its meaning; it only reached its season."
    ]
  },
  {
    id: "exhausted-cant-leave",
    category: "mortality",
    catTh: "บริบทชีวิตจริง",
    catEn: "Everyday Context",
    questionTh: "เหนื่อยมาก อยากหนีไปพักเงียบๆ แต่ภาระชีวิตทำให้ไปไม่ได้จริงๆ",
    questionEn: "I'm exhausted and want to disappear somewhere quiet, but my responsibilities won't let me.",
    contextTh: "มุมมองบริบท: คนที่ต้องส่งเงินดูแลครอบครัว กับคนที่เพิ่งสูญเสียและอยู่บ้านเดิมคนเดียว ย่อมต้องการจังหวะการพักที่ไม่เหมือนกันเลย",
    contextEn: "Context Lens: Someone supporting a family financially needs a very different kind of rest than someone grieving alone in a quiet house.",
    answerTh: [
      "ถ้าคุณมีภาระที่ต้องดูแลคนข้างหลัง เราจะไม่ชวนให้ทิ้งทุกอย่างเพื่อหนีไปพักใจครับ เพราะความจริงของชีวิตแต่ละคนไม่เหมือนกัน ลองหา 'พื้นที่เงียบ 5 นาทีในชีวิตเดิม' เช่น ระหว่างนั่งรถกลับบ้าน หรือก่อนหลับตาตอนกลางคืน เพื่อวางหน้าที่ลงชั่วคราวก็เพียงพอสำหรับวันนี้แล้ว",
      "แต่หากความเหนื่อยของคุณเกิดจากบ้านที่เต็มไปด้วยความทรงจำหลังการจากลา ไม่ต้องเร่งให้ตัวเอง 'มูฟออน' เร็วเกินไปครับ แค่ค่อยๆ ปรับจังหวะวันต่อวันทีละนิดก็ถือว่าใจดีกับตัวเองมากแล้ว"
    ],
    answerEn: [
      "If others depend on your income, we wouldn't tell you to walk away from your life to find peace. Look instead for a quiet 5-minute pause inside your existing day—on the ride home or just before sleep.",
      "And if your exhaustion comes from living inside a home full of memories after a loss, you don't have to rush moving on. Taking life gently, one small rhythm at a time, is already enough."
    ]
  },
  {
    id: "anger-holding",
    category: "loss",
    catTh: "รู้ทันอารมณ์",
    catEn: "Emotional Awareness",
    questionTh: "โกรธแล้วเก็บมาคิดวนซ้ำ ค้างคาใจมานาน ควรวางลงอย่างไร?",
    questionEn: "I keep replaying moments that made me angry. How do I stop carrying it?",
    contextTh: "มุมมองบริบท: ใจที่วนซ้ำมักเกิดจากความเหนื่อยล้าสะสมหรือความรู้สึกว่าตัวเองไม่ได้รับความเป็นธรรม — จึงไม่ควรสั่งตัวเองให้ 'เลิกโกรธ' ทันที",
    contextEn: "Context Lens: Replaying anger often grows from accumulated fatigue or feeling unheard—forcing yourself to 'just stop' rarely helps.",
    answerTh: [
      "เวลาเราโกรธแล้วเก็บไว้ สิ่งที่ร้อนที่สุดมักไม่ใช่เหตุการณ์ที่ผ่านไปแล้ว แต่เป็นความคิดที่วนซ้ำอยู่ในใจเราเอง ลองวางโทรศัพท์ลงสักครู่ แล้วสังเกตเงียบๆ ดูครับว่า ความรู้สึกตอนนี้กำลังปกป้องเรา หรือกำลังกินแรงเราอยู่",
      "ไม่จำเป็นต้องรีบให้อภัยในทันทีครับ แค่เริ่มเห็นว่าตัวเองกำลังถือถ่านร้อนอยู่ แล้วค่อยๆ คลายมือลงทีละนิดก็พอ"
    ],
    answerEn: [
      "When we hold onto anger, what burns most isn't the moment that passed—it's the mind replaying it.",
      "Pause for a quiet breath and notice: is this feeling protecting you right now, or quietly draining you? You don't have to force forgiveness today—just notice the weight you're still holding."
    ]
  },
  {
    id: "confusion-decisions",
    category: "natural",
    catTh: "กฎธรรมชาติ & การตัดสินใจ",
    catEn: "Natural Law & Choices",
    questionTh: "ช่วงนี้สับสน ตัดสินใจไม่ถูกเลย กลัวเลือกผิดแล้วเสียเวลาเปล่า",
    questionEn: "I feel stuck and afraid of choosing wrong and wasting my years.",
    contextTh: "มุมมองบริบท: ความลังเลมักไม่ได้แปลว่าไม่เก่ง แต่เกิดจากข้อมูลรอบตัวยังไม่ครบในขณะที่ใจต้องรีบรับผิดชอบหลายด้านพร้อมกัน",
    contextEn: "Context Lens: Hesitation rarely means incapacity—it often appears when we carry too many unknowns under daily pressure.",
    answerTh: [
      "บางทีความสับสนไม่ได้แปลว่าเราไม่เก่งนะครับ แต่เกิดจากเราพยายามถือทั้งเรื่องที่ทำได้ และเรื่องที่ควบคุมไม่ได้ไว้พร้อมกัน",
      "เหมือนแม่น้ำที่ต้องเจอโค้งน้ำก่อนจะเห็นทางข้างหน้า ลองค่อยๆ วางเรื่องที่ยังอยู่นอกมือลงก่อน แล้วทำเฉพาะก้าวเล็กๆ ที่ชัดที่สุดในวันนี้ดูครับ"
    ],
    answerEn: [
      "Confusion rarely means you're incapable—often it's just trying to hold what you can control and what you can't at the same time.",
      "Like a river that only sees the next bend once it reaches it, set down what lies outside your hands and take only the clearest small step in front of you today."
    ]
  },
  {
    id: "lost-meaning",
    category: "mortality",
    catTh: "วิถีชีวิตกับความตาย",
    catEn: "Life & Mortality",
    questionTh: "รู้สึกเหมือนใช้ชีวิตไปวันๆ ไม่มีเป้าหมาย ไม่รู้ความหมายคืออะไร",
    questionEn: "Days feel repetitive and I feel like life has lost its meaning.",
    contextTh: "มุมมองบริบท: บางช่วงที่งานหรือกิจวัตรหนักซ้ำเดิมทุกวัน ใจจะเริ่มชาจากความเร่งรีบ ไม่ได้แปลว่าชีวิตไม่มีคุณค่า",
    contextEn: "Context Lens: Heavy repetition can numb our awareness—feeling disconnected doesn't mean your life lacks value.",
    answerTh: [
      "หลายครั้งเราไม่ได้ขาดความหมายในชีวิตหรอกครับ แต่ใจเราวิ่งไปไกลเกินจนลืมกลับมาอยู่กับวันนี้",
      "ลองหยุดคิดเรื่องทั้งหมดสักลมหายใจหนึ่ง แล้วหันมามองสิ่งธรรมดาตรงหน้า—ถ้วยน้ำอุ่นๆ ลมหายใจตอนนี้ หรือใครสักคนที่ยังอยู่ข้างๆ คุณครับ บางทีความหมายของวันนี้ไม่ได้อยู่ไกลขนาดนั้น"
    ],
    answerEn: [
      "Often we haven't lost meaning—our mind has simply run too far ahead to stay with today.",
      "Pause the whole story for one breath and look at what's ordinary right here: a warm cup, this breath, or someone still beside you."
    ]
  }
];
