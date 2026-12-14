const START_DATE = "2027-02-06";

const SEASON = [
  ["為什麼倒過來", "最後才米蘭，購物袋不用拖兩週", "羅馬進、米蘭出。Outlet 與金四角放最後兩天，2/21 託運就走。不是因為羅馬比較好玩，是行李。"],
  ["羅馬", "五晚：梵蒂岡、龐貝、競技場、舊城", "2/7 落地梵蒂岡休。2/8 梵蒂岡、2/9 只去龐貝，不進拿坡里市區、2/10 競技場。2/11 舊城慢走，2/12 轉佛羅倫斯。"],
  ["佛羅倫斯", "三晚：烏菲茲、工坊、大衛", "2/12 轉場、2/13 烏菲茲和 Oltrarno 工坊、2/14 學院大衛。不去斜塔。"],
  ["米蘭", "最後四晚：Cenacolo、Serravalle、金四角", "2/17 下午到、2/18 最後的晚餐與屋頂、2/19 週五 Serravalle、2/20 金四角進店收箱、2/21 早飛。"],
  ["晚上", "16:30 是館關門，不是一天結束", "18:00 aperitivo、19:30 晚餐、21:00–21:30 夜走。"],
  ["不要加的", "嘉年華舞會、五漁村、阿瑪菲", "2 月南邊海岸多半關門。大包留到米蘭最後兩天再買。"],
];

const COMPARE = [
  ["FCO → 羅馬飯店", "Leonardo Express 約 32 分到 Termini，再一台計程車", "定價計程車直達約 €55–65、45 分。四人加兩顆箱，這個比較省力"],
  ["羅馬 → 龐貝", "Freccia 到拿坡里車站約 1 時 10 分，再計程車去遺址（採用）", "車站只是轉車，不進拿坡里市區。不要 Circumvesuviana"],
  ["羅馬 → 佛羅倫斯 SMN", "Frecciarossa 約 1 時 30 分（採用）", "A1 約 3 小時＋ZTL，不自己開"],
  ["佛羅倫斯 → 威尼斯 S. Lucia", "Frecciarossa 約 2 時 05 分（採用）", "島上沒車"],
  ["S. Lucia → Gritti Palace（帶大箱）", "vaporetto 有大箱限制", "水上計程車＝威尼斯的計程車，車站碼頭現場叫"],
  ["威尼斯 → 米蘭 Centrale", "Frecciarossa 約 2 時 25 分（採用）", "A4 約 2 時 45 分，不自己開"],
  ["米蘭 → Serravalle", "官方接駁約 1 時 15–30 分（回程寫死）", "這天箱留飯店，接駁即可"],
  ["Hilton Milan → MXP T1", "Centrale 的 Malpensa Express 約 55 分，當備案", "請櫃檯預約計程車，約 50 分。Uber 在米蘭是 Black，更貴"],
];

// 行前審視：會動到整趟的事。每條都要有人去確認，確認完改這裡。
const RISKS = [
  {
    level: "mid",
    title: "落地 07:15，入住 15:00，中間 8 小時",
    body: "小孩夜航後沒床可躺。NH Fori Imperiali 訂的是 2/7 起，提早入住只是「視房況」，不保證。要確定有床就請運通加訂 2/6 那一晚，或請他們先向飯店要求保證提早入住。進城已改成 FCO 定價計程車直達門口（約 €55–65）。",
  },
  {
    level: "mid",
    title: "2/8–2/10 連三天硬",
    body: "梵蒂岡，隔天 09:20 火車去龐貝，再隔天競技場。2/11 是舊城慢走，不用搬家。小孩撐不住時，龐貝是第一個可以砍的，票和火車都訂可退的。",
  },
  {
    level: "mid",
    title: "入境：EES 按指紋，ETIAS 還沒上路",
    body: "EES 已實施，第一次入境要拍照按指紋，FCO 出關多抓 30–60 分。ETIAS 目前官方寫「尚未運作」、沒有新日期。出發前兩週再查一次 travel-europe.europa.eu；上路的話每人 €20 線上申請。",
  },
  {
    level: "low",
    title: "罷工與淹水",
    body: "義大利鐵路罷工通常提前公告。四個坐火車的日子（2/9、12、15、17）前一晚看 Trenitalia App。威尼斯二月偶有 acqua alta，帶防水鞋即可，不用改行程。",
  },
];

// 要訂的東西。from＝可以動手的日期，due＝建議最晚。日期用台灣時間看。
const TASKS = [
  {
    id: "flight", must: true, done: true, from: "2026-11-01", due: "2026-12-07", days: [1, 16],
    title: "機票：華航 CI75 去程＋長榮 BR96 回程",
    body: "兩段都買好了。去程 2/6 CI75 23:25 桃園→羅馬 FCO；回程 2/21 BR96 11:00 米蘭 MXP→桃園。兩個 PNR，各自線上報到、各自選位。",
  },
  {
    id: "stay", must: true, done: true, from: "2026-11-01", due: "2026-12-14",
    title: "住宿四段都訂好了",
    body: "羅馬 NH Collection Fori Imperiali 2/7–12、佛羅倫斯 W Florence 2/12–15、威尼斯 Gritti Palace 2/15–17（以上運通代訂，各 2 間）、米蘭 Hilton Milan 2/17–21。羅馬 1/31 中午前可免費取消。",
    url: "#stay", link: "看住宿頁",
    premium: { name: "羅馬加訂 2/6 一晚", rec: false, note: "落地 07:15 想直接進房才需要。" },
  },
  {
    id: "supper", must: true, done: true, from: "2026-12-10", due: "2026-12-20", days: [13],
    title: "《最後的晚餐》2/18（四）09:30",
    body: "已訂 2/18（四）09:30 官方英文導覽場，全票 3 張加未滿 18 歲 1 張。當天提早 30 分鐘到 via Fratelli Ruffini 售票處驗票，四本護照都帶。票上姓名不能改。",
    url: "https://cenacolovinciano.org/en/", link: "cenacolovinciano.org",
    premium: { name: "含票英文導覽（GetYourGuide／Viator）", rec: false, note: "官方已訂到，不需要。" },
  },
  {
    id: "vatican", must: true, done: true, from: "2026-12-10", due: "2026-12-17", days: [3],
    title: "梵蒂岡博物館　2/8（一）",
    body: "官方 60 天前開賣，也就是 12/10 左右。2/7 週日休、2/11 拉特朗條約休，2/9 是龐貝、2/10 上午競技場嚮導不能動，所以梵蒂岡只有 2/8。上午時段已售完（12/14 查），訂 13:00–14:00 之間的 Admission Tickets，上午改去聖彼得大教堂。張數：全票 3 張；小孩 4 歲，未滿 7 歲免費，不用買優待票，帶護照證明年齡。",
    url: "https://tickets.museivaticani.va/", link: "tickets.museivaticani.va",
    premium: { name: "官方早場", rec: false, note: "2/8 上午已售完。" },
  },
  {
    id: "uffizi", must: true, from: "2026-12-20", due: "2027-01-16", days: [8, 9],
    title: "烏菲茲 2/13（六）＋學院 2/14（日）",
    body: "2027 年的票還沒開賣（12/10 查），官方沒有公布日期，「12/20 起」是估的，每週看一次。兩館是不同網站：烏菲茲選「GLI UFFIZI - INGRESSO」（不是 SCUOLE）；學院從 galleriaaccademiafirenze.it 點進 B-ticket，買單館票，不買 48／72 小時聯票。各訂 3 張 Intero 加 1 張 18 歲以下 Gratuito，同一筆訂單、最早場。",
    url: "https://www.uffizi.it/en/tickets", link: "uffizi.it",
  },
  {
    id: "freccia", must: true, from: "2026-12-13", due: "2027-01-09", days: [4, 7, 10, 12],
    title: "Frecciarossa 五段",
    body: "2/9 來回已買（12/14）：羅馬 09:20→拿坡里 10:33（FR 9505，3 車包廂）、拿坡里 16:50→羅馬 18:00（FR 9660，2 車）。還要買三班：2/12 羅馬 10:05→佛羅倫斯 11:46（FR 9524）；2/15 佛羅倫斯 10:20→威尼斯 12:34（FR 9490）；2/17 威尼斯 10:48→米蘭 13:16（FR 9724）。訂 Business、Economy 票種，四人同車廂。未滿 15 歲查 Bimbi Gratis 家庭優惠。",
    url: "https://www.trenitalia.com/en.html", link: "trenitalia.com",
    premium: { name: "Business（優先選 Salottino 四人包廂）", rec: true, note: "座位寬、人少、行李好放。不要選 Area Silenzio 靜音車廂。" },
  },
  {
    id: "doge", must: false, from: "2027-01-01", due: "2027-01-16", days: [11],
    title: "威尼斯總督宮　2/16（二）",
    body: "官方票，30 天前買比較便宜。09:00 開門進。",
    url: "https://palazzoducale.visitmuve.it/en/", link: "visitmuve.it",
  },
  {
    id: "sanmarco", must: false, from: "2027-01-01", due: "2027-02-04", days: [11],
    title: "聖馬可大教堂　2/16（二）",
    body: "官方網站訂 11:30 前後的時段，排在總督宮之後。只買大教堂本體，票面 €10；黃金祭壇屏和博物館陽台是加購，各再加 €10，帶小孩不用全買。兒童票價和開放時間訂票時再確認（查到是週一到週六 09:30–17:15）。",
    url: "https://tickets.basilicasanmarco.it/en/", link: "tickets.basilicasanmarco.it",
  },
  {
    id: "etias", must: true, from: "2027-01-06", due: "2027-01-23",
    title: "確認 ETIAS 是否上路",
    body: "目前官方寫尚未運作。出發前再查一次；上路的話四人各自線上申請，€20／人（未滿 18 免費）。只認 europa.eu 官方網站。",
    url: "https://travel-europe.europa.eu/etias_en", link: "travel-europe.europa.eu",
  },
  {
    id: "colosseo", must: true, from: "2027-01-11", due: "2027-01-13", days: [5],
    title: "競技場聯票　2/10（三）",
    body: "有約嚮導（只有 2/10 上午）。先問嚮導：票誰買、約幾點入場，問清楚再訂。官方 30 天前開賣，也就是 1/11。記名票，帶護照。四人同一場。",
    url: "https://ticketing.colosseo.it/en/", link: "ticketing.colosseo.it",
    premium: { name: "含競技場地面層／地下", rec: true, note: "名額少，開賣當天訂。" },
  },
  {
    id: "pompeii", must: true, from: "2027-01-10", due: "2027-01-27", days: [4],
    title: "龐貝遺址　2/9（二）",
    body: "官方記名票。火車到 Napoli Centrale 只為轉車，出站叫計程車去 Pompei Scavi，定價約 €70 單程另加過路費，上車前講好來回。不進拿坡里老城。",
    url: "https://pompeiisites.org/en/", link: "pompeiisites.org",
  },
  {
    id: "pantheon", must: false, from: "2027-01-11", due: "2027-02-04", days: [6],
    title: "萬神殿　2/11（四）",
    body: "官方指定時段票，成人 €7，未滿 18 免費。訂 11:30 前後的場次。現場也能買，但要排隊。開賣時間訂票時再確認。",
    url: "https://www.museiitaliani.it/", link: "museiitaliani.it",
  },
  {
    id: "duomo-mi", must: false, from: "2027-01-10", due: "2027-01-30", days: [13],
    title: "米蘭大教堂屋頂　2/18（四）",
    body: "選電梯票。排在最後的晚餐之後。",
    url: "https://www.duomomilano.it/en/", link: "duomomilano.it",
  },
  {
    id: "serravalle", must: true, from: "2027-01-20", due: "2027-01-30", days: [14],
    title: "Serravalle 接駁　2/19（五）",
    body: "官方 Zani Viaggi：Centrale 08:30／Largo Cairoli 09:00 發車，回程 16:15 一班。住 Hilton Milan，從 Centrale 上車，走路約 5–7 分。訂票時再核對時刻。成人約 €25。",
    url: "https://www.mcarthurglen.com/en/outlets/it/designer-outlet-serravalle/services/bus-connection/", link: "mcarthurglen.com",
    premium: { name: "Flex Ticket", rec: false, note: "可改回程時間。逛到一半想提早走才有用。" },
  },
  {
    id: "apps", must: true, from: "2027-01-20", due: "2027-02-03",
    title: "叫車 App：Free Now／itTaxi",
    body: "義大利沒有便宜 UberX。羅馬、米蘭用 Free Now 叫白色計程車；Uber 多半是 Black。先綁好信用卡，在台灣收簡訊驗證。",
  },
  {
    id: "final", must: true, from: "2027-02-03", due: "2027-02-05",
    title: "出發前 3 天總核對",
    body: "兩段航班時刻、Cenacolo 場次、五段 Freccia、有沒有罷工公告。",
  },
  {
    id: "watertaxi", must: false, days: [10, 12],
    title: "威尼斯水上計程車",
    body: "2/15 在 S. Lucia 碼頭現場叫，直達 Gritti Palace。2/17 前一晚請飯店禮賓代訂，09:50 從飯店上船。一艘坐四人加行李。2/16 傍晚的 1 號線買單程票就好。",
  },
];

const CHECK_GROUPS = [
  ["證件與入境", [
    "護照效期超過 2027/8，四本都看",
    "ETIAS 已確認（未上路就不用辦）",
    "旅行保險單（含取消）",
    "國際雙幣卡＋歐元現金 €300",
  ]],
  ["票券（存手機也印一份）", [
    "華航去程 2/6 TPE→FCO",
    "長榮 BR96 2/21 MXP→TPE",
    "Frecciarossa 五段",
    "梵蒂岡 2/8、龐貝 2/9",
    "競技場 2/10",
    "萬神殿 2/11",
    "烏菲茲 2/13、學院 2/14",
    "總督宮 2/16",
    "聖馬可大教堂 2/16",
    "《最後的晚餐》2/18 09:30",
    "米蘭大教堂屋頂 2/18",
    "Serravalle 接駁 2/19",
    "住宿確認函 4 段：NH 羅馬、W 佛羅倫斯、Gritti 威尼斯、Hilton 米蘭",
    "Amex 白金卡本人帶著，入住出示才有升等和折抵",
  ]],
  ["手機", [
    "Free Now、itTaxi 已登入並綁卡",
    "Trenitalia、華航、長榮、AVM Venezia",
    "eSIM 或歐遊卡",
    "行動電源、Type L／C 轉接頭",
  ]],
  ["行李", [
    "大箱不超過 2 顆，每人一個背包",
    "行李鋼纜鎖 2 條，火車上把大箱鎖在行李架",
    "護照、現金、卡放貼身包，不進行李箱",
    "防水外套、防滑靴",
    "薄羽絨、手套、小孩備用乾襪",
    "回程箱子留一半空位給 Outlet",
  ]],
  ["最後兩天", [
    "2/20 所有購物袋當晚收進託運箱",
    "退稅單、護照、收據放同一個夾子",
    "2/21 06:30 鬧鐘，06:50 計程車已預約",
    "MXP 先海關 Otello 感應退稅，再去報到",
  ]],
];

const SHOP = [
  ["2/10", "rome", "競技場後 Monti 短走", "只看不買。2/9 龐貝，不逛街。"],
  ["2/13", "florence", "Oltrarno 工坊", "烏菲茲之後。小件可買。"],
  ["2/16", "venice", "Mercerie → 里亞托", "面具、紙品工坊。仍不要大包。"],
  ["2/17", "milan", "迴廊＋Montenapoleone 櫥窗", "轉場日只看窗、記店。"],
  ["2/19", "milan", "Serravalle Outlet", "整天，平日人少。現場退稅。"],
  ["2/20", "milan", "金四角進店", "旗艦和 Outlet 沒買到的。當晚收箱，隔天托運。"],
];

const LUGGAGE = [
  ["2/7", "FCO → NH Fori Imperiali", "定價計程車直達門口。"],
  ["2/9", "龐貝當日來回", "大箱留羅馬。只帶背包。"],
  ["2/12", "羅馬 → 佛羅倫斯", "Freccia。SMN 出站一台計程車。"],
  ["2/15", "佛羅倫斯 → 威尼斯", "Freccia。S. Lucia 碼頭現場叫水上計程車。"],
  ["2/17", "威尼斯 → 米蘭", "水上計程車到車站，Freccia 到 Centrale，走到 Hilton Milan 約 5–7 分。"],
  ["2/19", "Serravalle", "大箱留飯店。袋子先放房間。"],
  ["2/20", "金四角", "買完當晚把所有袋子塞進託運。"],
  ["2/21", "Hilton Milan → MXP T1", "06:50 一台計程車。先 Otello 退稅再報到。"],
];

const STOPS = [
  { k: "fly", name: "台北", sub: "2/6（六）夜航", leg: "華航直飛約 14 時" },
  { k: "rome", name: "羅馬", nights: 5, sub: "2/7–12　梵蒂岡、龐貝、競技場、舊城", leg: "Freccia 1 時 30 分" },
  { k: "florence", name: "佛羅倫斯", nights: 3, sub: "2/12–15　烏菲茲、工坊、大衛", leg: "Freccia 2 時 05 分" },
  { k: "venice", name: "威尼斯", nights: 2, sub: "2/15–17　總督宮、聖馬可大教堂、里亞托", leg: "Freccia 2 時 25 分" },
  { k: "milan", name: "米蘭", nights: 4, sub: "2/17–21　最後的晚餐、Outlet、金四角", leg: "長榮 BR96 約 12 時" },
  { k: "fly", name: "台北", sub: "2/22（一）清晨" },
];

const DAYS = [
  {
    n: 1, city: "台北", title: "初一夜航，飛羅馬",
    stay: "華航機上過夜",
    cover: "photos/italy/rome-colosseum.jpg",
    rent: { yes: false, label: "不租車", reason: "出國日只處理桃園。" },
    hotel: { name: "機上", arrive: "次日清晨羅馬 FCO", checkIn: "—" },
    photos: [
      { src: "photos/italy/rome-colosseum.jpg", cap: "明天落地羅馬，不是米蘭" },
      { src: "photos/italy/frecciarossa.jpg", cap: "之後由南往北坐 Freccia" },
    ],
    transport: {
      mode: "飛機",
      detail: "華航 CI75，2/6 23:25 桃園起飛，直飛羅馬 FCO，已買好。落地約隔天 07:15，以機票為準。",
      drive: "不適用",
    },
    slots: [
      { t: "19:00", title: "離開台北市區", d: "2/6 是大年初一，出城車多，時間抓寬。華航在 T1，不是長榮 T2。" },
      { t: "20:30", title: "桃園 T1 報到", d: "起飛前 3 小時。大箱不超過 2 顆。" },
      { t: "23:00", title: "登機", d: "落地羅馬週日，梵蒂岡休，節奏可以慢。" },
      { t: "23:25", title: "CI75 起飛", d: "CET＝台灣 −7。", buf: true },
    ],
  },
  {
    n: 2, city: "羅馬", title: "落地、特拉斯提弗列（梵蒂岡休）",
    stay: "NH Collection Fori Imperiali，連住 5 晚",
    cover: "photos/italy/rome-trastevere.jpg",
    rent: { yes: false, label: "不租車 · 計程車", reason: "機場定價計程車直達飯店。週日梵蒂岡休，當恢復日。" },
    hotel: { name: "NH Collection Roma Fori Imperiali", arrive: "約 09:45 到；先寄行李", checkIn: "15:00；Amex 優惠視房況提早入住" },
    photos: [
      { src: "photos/italy/rome-trastevere.jpg", cap: "特拉斯提弗列，週日晚上吃飯走路" },
      { src: "photos/italy/rome-vatican.jpg", cap: "梵蒂岡明天再進" },
      { src: "photos/italy/rome-pantheon.jpg", cap: "萬神殿留到 2/11" },
    ],
    transport: {
      mode: "機場定價計程車",
      detail: "FCO 航廈外正規排班的白色計程車，到市中心定價約 €55–65，四人加兩顆箱一台。上車前先確認價格，不理會大廳裡攬客的人。",
      drive: "備案：Leonardo Express 到 Termini 約 32 分，再轉一台計程車。",
    },
    slots: [
      { t: "07:15", title: "FCO T3 抵達", d: "以機票為準。入境按指紋＋行李 60–90 分。" },
      { t: "08:45", title: "排班處上計程車", d: "到飯店約 45 分。不要在租車櫃台停留。", buf: true },
      { t: "09:45", title: "飯店寄行李", d: "Via di Santa Eufemia 19。出示 Amex 白金卡，問能不能提早入住，兩間要相鄰。" },
      { t: "11:00", title: "午餐、短睡", d: "週日梵蒂岡休，禁止暴走。" },
      { t: "15:00", title: "入住", d: "鬧鐘設。傍晚再出門。" },
      { t: "16:30", title: "特拉斯提弗列散步", d: "從飯店坐計程車約 10 分，不用走。" },
      { t: "18:00", title: "aperitivo", d: "Piazza Santa Maria。" },
      { t: "19:45", title: "晚餐", d: "走到吃到。明天梵蒂岡早，今晚早回。" },
      { t: "21:15", title: "計程車回飯店", d: "22:00 睡。" },
    ],
  },
  {
    n: 3, city: "羅馬", title: "聖彼得大教堂，下午梵蒂岡博物館、西斯汀",
    stay: "羅馬第 2 晚　2/8 週一",
    cover: "photos/italy/rome-vatican.jpg",
    rent: { yes: false, label: "不租車 · 計程車", reason: "飯店到梵蒂岡計程車約 15–20 分，來回都叫車。" },
    hotel: { name: "續住", arrive: "已在飯店", checkIn: "已入住" },
    photos: [
      { src: "photos/italy/rome-vatican.jpg", cap: "週一開館。2/11 休，所以必須今天或明天" },
      { src: "photos/italy/rome-trastevere.jpg", cap: "下午不要再排遠" },
    ],
    transport: { mode: "計程車", detail: "飯店到聖彼得廣場計程車約 15–20 分。下午博物館入口在 Viale Vaticano，從廣場走約 20 分。晚餐後在 Prati 叫車回飯店。", drive: "沒有停車場這回事。" },
    slots: [
      { t: "08:00", title: "出發", d: "肩、膝蓋住。大教堂和博物館都要。" },
      { t: "08:30", title: "聖彼得大教堂", d: "免費、不用訂票，在廣場排安檢，早上隊最短。看聖殤、青銅華蓋。圓頂另外收費，看體力再決定。" },
      { t: "10:30", title: "聖彼得廣場＋聖天使堡外觀", d: "沿協和大道走到天使橋。城堡走外觀就夠。" },
      { t: "11:45", title: "午餐", d: "Borgo Pio 一帶，坐下來休息，下午要走三小時。" },
      { t: "13:30", title: "梵蒂岡博物館", d: "上午時段已售完，改下午。13:30 是暫定，以訂到的時段為準。入口在 Viale Vaticano，從廣場走過去約 20 分。先拉斐爾廳→西斯汀。" },
      { t: "16:00", title: "西斯汀", d: "禁拍。看完就出館，不要加競技場。" },
      { t: "19:00", title: "Prati 晚餐", d: "Via Cola di Rienzo，離博物館出口近。吃完叫車回飯店。" },
      { t: "21:00", title: "計程車回飯店", d: "明天龐貝，09:20 火車。" },
    ],
  },
  {
    n: 4, city: "龐貝", title: "龐貝遺址，不進拿坡里",
    stay: "羅馬第 3 晚　2/9 週二　當晚回羅馬",
    cover: "photos/italy/pompeii.jpg",
    rent: { yes: false, label: "不自駕 · 計程車", reason: "火車到拿坡里車站只為轉車。出站叫一台計程車去遺址，看完直接回。禁止 Circumvesuviana。" },
    hotel: { name: "續住羅馬", arrive: "16:50 Freccia，18:00 回到 Termini", checkIn: "已入住" },
    photos: [
      { src: "photos/italy/pompeii.jpg", cap: "龐貝，二月較空但風大" },
      { src: "photos/italy/frecciarossa.jpg", cap: "羅馬到拿坡里車站約 1 時 10 分，市區不進" },
      { src: "photos/italy/rome-trastevere.jpg", cap: "傍晚回羅馬吃飯休息，明天競技場" },
    ],
    transport: {
      mode: "Frecciarossa ＋ 一台計程車",
      detail: "Termini→Napoli Centrale 約 1 時 10 分。出站直接叫車到 Pompei Scavi，不進拿坡里。看完原車或另一台回車站，搭下一班 Freccia 回羅馬。",
      drive: "不從羅馬開車。A1 約 2 時 15 分，比火車慢。",
    },
    slots: [
      { t: "08:40", title: "飯店出發", d: "計程車到 Termini 約 10 分，09:00 前到站。正常吃早餐，不用摸黑出門。" },
      { t: "09:20", title: "Freccia 往拿坡里", d: "已買。FR 9505，10:33 到 Napoli Centrale。3 車 Salottino 包廂，座位 3A、3B、4A、4B。票含 Termini 的 FrecciaClub 貴賓室。帶水、帽子、小孩的點心。大箱留羅馬。" },
      { t: "10:45", title: "車站叫一台計程車", d: "直達遺址入口。不走路去披薩店、不進老城。" },
      { t: "11:30", title: "龐貝遺址", d: "官方票。選一條線，約 2 時 45 分，不用趕。風大就縮短。小孩先吃點心墊著。" },
      { t: "14:15", title: "晚午餐", d: "遺址門口坐下來吃。不訂拿坡里名店。" },
      { t: "15:15", title: "計程車回拿坡里車站", d: "約 40 分，留塞車的時間。", buf: true },
      { t: "16:50", title: "Freccia 回羅馬", d: "已買。FR 9660，18:00 到 Termini。2 車 Business，座位 11A、11B、12A、12B。Economy 票要改只能在發車前改（14:55、15:50、17:25 都有）。" },
      { t: "18:05", title: "Termini 回飯店", d: "計程車約 10 分。簡單晚餐。明天競技場 08:40 入場。" },
      { t: "20:30", title: "早睡", d: "明天競技場，從飯店走路約 10 分就到。" },
    ],
  },
  {
    n: 5, city: "羅馬", title: "競技場、廣場、帕拉提諾",
    stay: "羅馬第 4 晚　2/10 週三",
    cover: "photos/italy/rome-colosseum.jpg",
    rent: { yes: false, label: "不租車", reason: "飯店走到競技場約 10 分，今天全程走路。" },
    hotel: { name: "續住", arrive: "已在飯店", checkIn: "已入住" },
    photos: [
      { src: "photos/italy/rome-colosseum.jpg", cap: "官方聯票含廣場與帕拉提諾" },
      { src: "photos/italy/rome-pantheon.jpg", cap: "下午不要再加長隊" },
    ],
    transport: { mode: "步行", detail: "飯店沿 Via dei Fori Imperiali 走到競技場約 10 分。時段提前 20 分到。", drive: "ZTL。" },
    slots: [
      { t: "08:40", title: "競技場入場", d: "嚮導帶，他只有今天上午有空，所以這天不能動。入場時間以嚮導約的為準，08:40 是暫定。" },
      { t: "10:30", title: "廣場＋帕拉提諾", d: "同一張聯票。" },
      { t: "13:00", title: "午餐", d: "離開遺址再吃。" },
      { t: "15:00", title: "Campidoglio", d: "看古羅馬屋頂，免費。" },
      { t: "17:30", title: "競技場外牆夜燈", d: "不用門票。" },
      { t: "19:30", title: "Monti 晚餐", d: "競技場後面街區。" },
      { t: "21:15", title: "走回飯店", d: "Monti 到飯店約 10 分。明天舊城慢走，不用早起。" },
    ],
  },
  {
    n: 6, city: "羅馬", title: "舊城慢走：納沃納、萬神殿、特雷維",
    stay: "羅馬第 5 晚　2/11 週四",
    cover: "photos/italy/rome-pantheon.jpg",
    rent: { yes: false, label: "不租車", reason: "全程走路。今天梵蒂岡休館，舊城不受影響。" },
    hotel: { name: "續住；今晚打包", arrive: "已在飯店", checkIn: "已入住" },
    photos: [
      { src: "photos/italy/rome-pantheon.jpg", cap: "萬神殿，指定時段票" },
      { src: "photos/italy/rome-trevi.jpg", cap: "特雷維，廣場上看不用錢" },
      { src: "photos/italy/rome-spanish.jpg", cap: "西班牙階梯，看一眼就走" },
    ],
    transport: { mode: "步行", detail: "飯店走到納沃納廣場約 20 分（或計程車 5 分），之後全程走路。特雷維噴泉離飯店約 10 分，小孩累了隨時可以先回去休息。", drive: "ZTL。" },
    slots: [
      { t: "09:30", title: "晚起、早餐", d: "連三天硬行程之後，不排早館。" },
      { t: "10:30", title: "納沃納廣場", d: "四河噴泉。免費。" },
      { t: "11:30", title: "萬神殿", d: "官方指定時段票，成人 €7，未滿 18 免費。裡面約 30 分鐘。" },
      { t: "12:30", title: "午餐", d: "萬神殿後面的巷子，不坐廣場正面那排。" },
      { t: "14:30", title: "特雷維噴泉", d: "廣場上看免費。走到池邊 €2（09:00–22:00），要排隊。" },
      { t: "15:30", title: "西班牙階梯", d: "走路 10 分。累了就從這裡叫車。" },
      { t: "17:00", title: "回飯店休息、打包", d: "明天 10:05 Freccia 去佛羅倫斯。" },
      { t: "19:30", title: "Monti 晚餐", d: "飯店旁邊的街區，走路就到。" },
      { t: "21:00", title: "早回", d: "明天退房。" },
    ],
  },
  {
    n: 7, city: "佛羅倫斯", title: "轉場，舊橋定位",
    stay: "W Florence，連住 3 晚　2/12 週五",
    cover: "photos/italy/florence-ponte.jpg",
    rent: { yes: false, label: "不租車", reason: "Freccia 約 1 時 40 分。W Florence 就在車站對面，出站走路 3–5 分，不用計程車。" },
    hotel: { name: "W Florence", arrive: "約 12:00", checkIn: "15:00；Amex FHR 視房況中午入住" },
    photos: [
      { src: "photos/italy/frecciarossa.jpg", cap: "羅馬→佛羅倫斯約 1 時 30 分" },
      { src: "photos/italy/florence-ponte.jpg", cap: "舊橋，下午只走外觀" },
      { src: "photos/italy/florence-duomo.jpg", cap: "主教堂外觀" },
    ],
    transport: { mode: "Frecciarossa ＋ 步行", detail: "Termini 10:05 → SMN 11:46（FR 9524）。W Florence 在 Piazza dell'Unità Italiana，車站對面走 3–5 分。", drive: "ZTL。不自己開。" },
    slots: [
      { t: "09:15", title: "羅馬退房", d: "一台計程車到 Termini 約 10 分，09:40 前到站。" },
      { t: "10:05", title: "Freccia 往 SMN", d: "FR 9524，約 1 時 40 分。" },
      { t: "11:46", title: "SMN 抵達", d: "走到 W Florence 約 5 分，不用計程車。" },
      { t: "13:00", title: "寄行李、午餐", d: "不進烏菲茲。" },
      { t: "16:00", title: "主教堂外觀＋舊橋", d: "建立方位。不爬 463 級圓頂。" },
      { t: "17:40", title: "舊橋黃昏", d: "二月日落約 17:40。金鋪不用進。" },
      { t: "18:30", title: "Santo Spirito aperitivo", d: "廣場坐。" },
      { t: "19:45", title: "Oltrarno 晚餐", d: "明天烏菲茲早場。" },
      { t: "21:15", title: "阿諾河夜走", d: "22:00 睡。" },
    ],
  },
  {
    n: 8, city: "佛羅倫斯", title: "烏菲茲，下午 Oltrarno 工坊",
    stay: "佛羅倫斯第 2 晚　2/13 週六",
    cover: "photos/italy/florence-uffizi.jpg",
    rent: { yes: false, label: "不租車", reason: "全步行。不要同一天加大衛。" },
    hotel: { name: "續住", arrive: "已在飯店", checkIn: "已入住" },
    photos: [
      { src: "photos/italy/florence-uffizi.jpg", cap: "波提切利在這裡，大衛不在" },
      { src: "photos/italy/florence-oltrarno.jpg", cap: "下午 Santo Spirito 一帶慢慢走" },
      { src: "photos/italy/florence-duomo.jpg", cap: "晚上看主教堂夜燈" },
    ],
    transport: { mode: "步行", detail: "W Florence 走到烏菲茲約 12–15 分。", drive: "ZTL。" },
    slots: [
      { t: "08:40", title: "烏菲茲門口", d: "提前 15 分。週六人多，訂最早場。" },
      { t: "09:00", title: "烏菲茲", d: "看波提切利那幾間就出。小孩累就 90 分鐘結束，不要走完整館。" },
      { t: "12:00", title: "午餐", d: "走出走廊再吃。" },
      { t: "14:30", title: "Oltrarno 工坊", d: "看到不想看就停。小件可買。" },
      { t: "16:30", title: "回飯店休息", d: "有力氣再進主教堂內部，沒有就不去。" },
      { t: "19:30", title: "晚餐", d: "南岸或聖十字。" },
      { t: "21:00", title: "主教堂夜燈", d: "22:00 回。明天大衛 09:30。" },
    ],
  },
  {
    n: 9, city: "佛羅倫斯", title: "學院大衛，然後收",
    stay: "佛羅倫斯第 3 晚　2/14 週日",
    cover: "photos/italy/florence-david.jpg",
    rent: { yes: false, label: "不租車", reason: "今天只做大衛。下午休息、打包。晚餐隨便吃。" },
    hotel: { name: "續住；今晚打包", arrive: "已在飯店", checkIn: "已入住" },
    photos: [
      { src: "photos/italy/florence-david.jpg", cap: "學院 Accademia，看大衛就出" },
      { src: "photos/italy/florence-oltrarno.jpg", cap: "工坊昨天走完" },
      { src: "photos/italy/florence-ponte.jpg", cap: "晚上隨便走一段就回" },
    ],
    transport: { mode: "步行", detail: "學院北岸，中午過河。", drive: "不需要。" },
    slots: [
      { t: "09:30", title: "學院 Accademia", d: "只看大衛。時段票提前買，因為週日人多，不是因為情人節。" },
      { t: "11:00", title: "午餐", d: "市場二樓或飯店附近。不要找情人節餐廳。" },
      { t: "13:00", title: "回飯店休息、打包", d: "明天去威尼斯。下午不再加景點。" },
      { t: "19:00", title: "晚餐", d: "飯店附近即可。2/14 餐廳會推套餐，不追。" },
      { t: "20:30", title: "回", d: "明天 10:00 SMN。不夜走。" },
    ],
  },
  {
    n: 10, city: "威尼斯", title: "轉場水城（嘉年華已過）",
    stay: "The Gritti Palace，連住 2 晚　2/15 週一",
    cover: "photos/italy/venice-canal.jpg",
    rent: { yes: false, label: "不自駕 · 計程車", reason: "島上沒車。大箱在車站碼頭叫水上計程車（威尼斯的計程車）。" },
    hotel: { name: "The Gritti Palace", arrive: "約 13:15", checkIn: "15:00；Amex FHR 視房況中午入住" },
    photos: [
      { src: "photos/italy/frecciarossa.jpg", cap: "佛羅倫斯→威尼斯約 2 時 05 分" },
      { src: "photos/italy/venice-sanmarco.jpg", cap: "聖馬可，沒有面具高峰" },
      { src: "photos/italy/venice-canal.jpg", cap: "大運河" },
    ],
    transport: { mode: "Frecciarossa ＋ 水上計程車", detail: "SMN 10:20 → S. Lucia 12:34（FR 9490）。出站碼頭叫一艘水上計程車直達 Gritti Palace，約 15–20 分。飯店到聖馬可走路約 7 分，今天不用買船票。", drive: "島上沒車。沒有 Uber。" },
    slots: [
      { t: "09:45", title: "W Florence 退房", d: "走到 SMN 約 5 分，10:00 前到月台。" },
      { t: "10:20", title: "Freccia 往威尼斯", d: "FR 9490，12:34 到 S. Lucia。" },
      { t: "12:45", title: "碼頭叫水上計程車", d: "跟船夫說 Gritti Palace，直接靠飯店。不要抬大箱擠 vaporetto。" },
      { t: "14:00", title: "寄行李、午餐", d: "不排總督宮。" },
      { t: "16:00", title: "聖馬可外觀", d: "建立方位。走路就到，今天不用買船票。" },
      { t: "18:00", title: "aperitivo", d: "離開廣場兩條街。" },
      { t: "19:30", title: "晚餐", d: "Cannaregio／Dorsoduro。" },
      { t: "21:00", title: "走回飯店", d: "22:00 睡。" },
    ],
  },
  {
    n: 11, city: "威尼斯", title: "總督宮、聖馬可大教堂、Mercerie",
    stay: "威尼斯第 2 晚　2/16 週二",
    cover: "photos/italy/venice-rialto.jpg",
    rent: { yes: false, label: "不租車", reason: "走路＋vaporetto。" },
    hotel: { name: "續住；今晚打包", arrive: "已在飯店", checkIn: "已入住" },
    photos: [
      { src: "photos/italy/venice-sanmarco.jpg", cap: "總督宮和大教堂在同一個廣場" },
      { src: "photos/italy/venice-rialto.jpg", cap: "里亞托逛街" },
      { src: "photos/italy/venice-canal.jpg", cap: "1 號線看燈" },
    ],
    transport: { mode: "步行／vaporetto", detail: "Mercerie 約 15–20 分。傍晚 1 號線買單程票，€9.50／人，75 分鐘有效。當天會搭三趟以上才換 1 日卡 €25。", drive: "無法駕駛。" },
    slots: [
      { t: "09:00", title: "總督宮", d: "官方票。約 2 小時，嘆息橋在動線裡。" },
      { t: "11:30", title: "聖馬可大教堂", d: "就在隔壁。官方網站訂時段票，只買大教堂本體（€10）就好，裡面約 30–40 分。肩膀膝蓋要遮，大背包要寄放。" },
      { t: "12:45", title: "午餐", d: "離開廣場。" },
      { t: "15:00", title: "Mercerie → 里亞托", d: "紙品、面具工坊。大買仍留米蘭。" },
      { t: "17:30", title: "vaporetto 1 號線", d: "天黑看燈。" },
      { t: "18:45", title: "Cannaregio aperitivo", d: "河邊。" },
      { t: "19:45", title: "晚餐", d: "避開英文套餐。" },
      { t: "21:15", title: "走回、打包", d: "明天 09:30 碼頭叫水上計程車去 S. Lucia。" },
    ],
  },
  {
    n: 12, city: "米蘭", title: "轉場米蘭，櫥窗先看",
    stay: "Hilton Milan，連住 4 晚　2/17 週三",
    cover: "photos/italy/milan-montenapoleone.jpg",
    rent: { yes: false, label: "不自駕", reason: "Freccia 直達 Centrale。Hilton Milan 就在車站旁邊，走路約 5–7 分。" },
    hotel: { name: "Hilton Milan", arrive: "約 13:30", checkIn: "15:00；先寄行李" },
    photos: [
      { src: "photos/italy/frecciarossa.jpg", cap: "威尼斯→米蘭約 2 時 25 分" },
      { src: "photos/galleria.jpg", cap: "迴廊，傍晚開始逛" },
      { src: "photos/italy/milan-montenapoleone.jpg", cap: "金四角，袋子只從這裡帶回家" },
    ],
    transport: { mode: "水上計程車 ＋ Frecciarossa ＋計程車", detail: "前一晚請 Gritti 禮賓訂水上計程車，從飯店上船到 S. Lucia 約 15–20 分。10:48 Freccia → Centrale 13:16（FR 9724）。Hilton Milan 在 Via Galvani 12，出站走路約 5–7 分；箱子多就叫一台計程車。下午坐地鐵 M3 到 Duomo，4 站。", drive: "ZTL。不自己開。" },
    slots: [
      { t: "09:50", title: "飯店上水上計程車去車站", d: "船程約 15–20 分，10:15 前到站。大箱上船，不要 vaporetto。" },
      { t: "10:48", title: "Freccia 往米蘭", d: "FR 9724，13:16 到 Centrale。" },
      { t: "13:20", title: "Centrale → Hilton Milan", d: "走路約 5–7 分，或一台計程車。寄行李、午餐。" },
      { t: "15:30", title: "迴廊＋Montenapoleone 櫥窗", d: "M3 從 Centrale 到 Duomo 4 站。只看窗、記店。後天 Outlet，大後天才進店。" },
      { t: "18:30", title: "金四角 aperitivo", d: "Cova 或附近。" },
      { t: "19:45", title: "晚餐", d: "迴廊附近。明天《最後的晚餐》09:30，08:35 出發。" },
      { t: "21:15", title: "杜奧莫夜燈", d: "M3 或計程車回飯店，22:00 睡。" },
    ],
  },
  {
    n: 13, city: "米蘭", title: "最後的晚餐、大教堂屋頂、Brera",
    stay: "米蘭第 2 晚　2/18 週四",
    cover: "photos/last-supper.jpg",
    rent: { yes: false, label: "不租車 · 計程車", reason: "早上計程車去感恩教堂，之後步行＋地鐵 M3。" },
    hotel: { name: "續住", arrive: "已在飯店", checkIn: "已入住" },
    photos: [
      { src: "photos/last-supper.jpg", cap: "15 分鐘，四人同一場" },
      { src: "photos/duomo-roof.jpg", cap: "屋頂選電梯" },
      { src: "photos/grazie.jpg", cap: "Santa Maria delle Grazie" },
      { src: "photos/galleria.jpg", cap: "午餐在迴廊" },
    ],
    transport: { mode: "計程車 ＋ 地鐵", detail: "Hilton Milan 到感恩教堂計程車約 15 分，要提早 30 分鐘到驗票。之後到杜奧莫計程車約 10 分。晚上 M3 回 Centrale。", drive: "不需要。" },
    slots: [
      { t: "08:35", title: "計程車去感恩教堂", d: "約 15 分，09:00 前到。" },
      { t: "09:00", title: "感恩教堂驗票", d: "via Fratelli Ruffini 售票處，場次前 30 分鐘到，帶四本護照。" },
      { t: "09:30", title: "《最後的晚餐》", d: "已訂 2/18 09:30 官方英文導覽場。裡面約 15 分。" },
      { t: "10:30", title: "大教堂內部＋屋頂", d: "電梯。" },
      { t: "13:00", title: "午餐", d: "迴廊。" },
      { t: "15:00", title: "Brera 散步", d: "畫廊外觀即可。今天不進店，小孩累了就回飯店休息。" },
      { t: "18:00", title: "Brera aperitivo", d: "不用訂位。" },
      { t: "19:30", title: "Navigli 晚餐", d: "明天 Outlet 08:30 從 Centrale 發車，21:30 前回。" },
    ],
  },
  {
    n: 14, city: "米蘭", title: "Serravalle Outlet（平日，人少）",
    stay: "米蘭第 3 晚　2/19 週五",
    cover: "photos/centrale.jpg",
    rent: { yes: false, label: "不自駕", reason: "官方接駁，不用租車還車。" },
    hotel: { name: "續住；袋子先放飯店", arrive: "接駁回程後回飯店", checkIn: "已入住" },
    photos: [
      { src: "photos/centrale.jpg", cap: "Centrale 08:30 上車，從 Hilton 走路約 5–7 分" },
      { src: "photos/italy/milan-montenapoleone.jpg", cap: "過季、折扣今天買" },
      { src: "photos/duomo.jpg", cap: "明天還有一天，今晚不用收箱" },
    ],
    transport: {
      mode: "官方 Outlet 接駁",
      detail: "官方 Zani Viaggi：Centrale 08:30／Largo Cairoli 09:00 發車，約 1 時 30 分。回程 16:15 一班。週五平日，人比週六少。成人約 €25。訂票時再核對時刻。",
      drive: "A7 約 1 時。不租。",
    },
    slots: [
      { t: "08:10", title: "走到 Centrale 接駁點", d: "從 Hilton 走路約 5–7 分，08:30 發車。箱留飯店。" },
      { t: "08:30", title: "去 Serravalle", d: "車程約 1 時 30 分。先攻寫好的 4 個品牌。" },
      { t: "10:15", title: "開門", d: "冬末 saldi 可能還在。戶外，穿防寒。" },
      { t: "13:00", title: "午餐＋現場退稅", d: "Global Blue 現場做。2/21 MXP 還要海關 Otello 感應，沒蓋章款會被扣回。" },
      { t: "16:15", title: "回程接駁", d: "官方時刻只有這一班。16:00 前到上車點。", buf: true },
      { t: "18:30", title: "回飯店放袋", d: "今晚不用收箱，明天買完一起收。" },
      { t: "19:30", title: "飯店附近晚餐", d: "不要再跑遠。" },
      { t: "21:30", title: "睡覺", d: "明天不用早起。" },
    ],
  },
  {
    n: 15, city: "米蘭", title: "金四角進店、收箱",
    stay: "米蘭第 4 晚　2/20 週六",
    cover: "photos/italy/milan-montenapoleone.jpg",
    rent: { yes: false, label: "不租車", reason: "地鐵 M3 來回金四角。明天早飛。" },
    hotel: { name: "續住；今晚收袋進託運", arrive: "已在飯店", checkIn: "已入住" },
    photos: [
      { src: "photos/italy/milan-montenapoleone.jpg", cap: "Outlet 沒買到的今天補" },
      { src: "photos/galleria.jpg", cap: "迴廊午餐" },
      { src: "photos/duomo.jpg", cap: "明天早飛，21:30 前回飯店" },
    ],
    transport: { mode: "地鐵 M3／計程車", detail: "Centrale 坐 M3 到 Montenapoleone 3 站。Corso Buenos Aires 離飯店近，走路約 10 分。買多了就叫計程車回飯店。", drive: "不需要。" },
    slots: [
      { t: "09:30", title: "晚起、早餐", d: "Outlet 隔天不排早館。《最後的晚餐》若只搶到今天，放上午。" },
      { t: "10:30", title: "金四角進店", d: "旗艦今天買，Outlet 買過的不重複。週六下午人多，最想去的店上午先進。" },
      { t: "13:00", title: "午餐", d: "迴廊或 Brera。" },
      { t: "14:30", title: "Corso Buenos Aires／La Rinascente", d: "平價與百貨。不要兩條都爆走。退稅單當場拿。" },
      { t: "17:00", title: "回飯店收箱", d: "所有袋子進託運。退稅單、護照、收據放同一個夾子。", buf: true },
      { t: "19:00", title: "飯店附近晚餐", d: "不要再跑遠。" },
      { t: "21:30", title: "睡覺", d: "06:30 起床。06:50 叫一台計程車。" },
    ],
  },
  {
    n: 16, city: "台北方向", title: "米蘭早班起飛",
    stay: "BR96 機上（2/22 清晨抵桃園）",
    cover: "photos/duomo.jpg",
    rent: { yes: false, label: "不自駕 · 計程車", reason: "行李不要擠地鐵。Free Now 或一台計程車直送 T1。米蘭 Uber 是 Black，通常更貴。" },
    hotel: { name: "機上", arrive: "2/22 約 06:10 桃園 T2", checkIn: "—" },
    photos: [
      { src: "photos/centrale.jpg", cap: "備用：叫不到車才改 Cadorna Express" },
      { src: "photos/italy/milan-montenapoleone.jpg", cap: "購物袋已在託運裡" },
      { src: "photos/italy/rome-colosseum.jpg", cap: "這趟從羅馬開始" },
    ],
    transport: {
      mode: "計程車 ＋ BR96",
      detail: "06:50 從 Hilton Milan 坐計程車，高速約 50 分到 MXP T1。BR96 11:00 起飛，已買好。TPE 2/22 約 06:10，長榮 T2。叫不到車就走到 Centrale 搭 Malpensa Express，約 55 分。",
      drive: "不租還車。",
    },
    slots: [
      { t: "06:30", title: "起床退房", d: "護照、登機證、退稅單、水。Outlet 袋已在箱。" },
      { t: "06:50", title: "飯店門口上計程車", d: "前一晚請櫃檯預約。", buf: true },
      { t: "07:50", title: "MXP T1 下車", d: "先海關 Otello 感應退稅條，再去長榮報到。8–9 點退稅常排隊。" },
      { t: "08:30", title: "報到＋托運", d: "國際線商務也要留時間。退稅沒感應，款會被扣回外加罰金。" },
      { t: "11:00", title: "BR96 起飛", d: "時區改回台灣。" },
      { t: "2/22 06:10", title: "桃園 T2", d: "長榮航廈。" },
    ],
  },
];

const FX = { EUR: 36, asOf: "2026-08-24" };
const PARTY = { adults: 3, children: 1, childAge: 4, hotelRooms: 2, size: 4 };

function twd(amount, cur) {
  if (cur === "TWD") return Math.round(amount);
  return Math.round(amount * FX[cur]);
}
function money(amount, cur) {
  const n = Math.round(amount);
  const local = cur === "TWD" ? `NT$${n.toLocaleString("zh-Hant")}` : `${cur} ${n.toLocaleString("zh-Hant")}`;
  if (cur === "TWD") return local;
  return `${local}（約 NT$${twd(amount, cur).toLocaleString("zh-Hant")}）`;
}
function bookingApt(ss, checkin, checkout) {
  const q = new URLSearchParams({
    ss, checkin, checkout,
    group_adults: String(PARTY.adults),
    group_children: String(PARTY.children),
    age: String(PARTY.childAge),
    no_rooms: "1",
    lang: "zh-tw",
    selected_currency: "TWD",
    nflt: "privacy_type=3",
  });
  return `https://www.booking.com/searchresults.zh-tw.html?${q}`;
}
function bookingHotelSearch(ss, checkin, checkout) {
  const q = new URLSearchParams({
    ss, checkin, checkout,
    group_adults: String(PARTY.adults),
    group_children: String(PARTY.children),
    age: String(PARTY.childAge),
    no_rooms: String(PARTY.hotelRooms),
    lang: "zh-tw",
    selected_currency: "TWD",
  });
  return `https://www.booking.com/searchresults.zh-tw.html?${q}`;
}
function airbnbSearch(place, checkin, checkout) {
  const q = new URLSearchParams({
    checkin, checkout,
    adults: String(PARTY.adults),
    children: String(PARTY.children),
  });
  return `https://www.airbnb.com.tw/s/${encodeURIComponent(place)}/homes?${q}`;
}

const STAYS = [
  {
    id: "rome",
    place: "羅馬 NH Collection Fori Imperiali",
    booked: {
      name: "NH Collection Roma Fori Imperiali",
      addr: "Via di Santa Eufemia 19, 00187 Roma",
      rooms: 2, room: "Superior 景觀房，23 ㎡",
      total: 2543 * 2, cur: "EUR",
      near: "競技場走路約 10 分、特雷維噴泉約 10 分、萬神殿約 15 分。Termini 計程車約 10 分，梵蒂岡計程車約 15–20 分。（步行時間是估的）",
      perks: "Amex The Hotel Collection：每房一次 USD 100 餐飲或 SPA 折抵，升等與提早入住、延遲退房視房況。已要求高樓層、兩間相鄰。房價不含早餐。",
      cancel: "1/31 當地時間 12:00 前免費取消，之後收全額房費。",
    },
    nights: 5,
    inn: "2027-02-07",
    out: "2027-02-12",
    why: "D2–D6　梵蒂岡 2/8、龐貝 2/9、競技場 2/10、舊城 2/11",
    apt: {
      name: "Prati 或 metro A 整套（4 人、2 房）",
      note: "落地坐定價計程車直達。2/12 轉佛羅倫斯，住太深的 Trastevere 搬箱會痛。問清：瞬熱熱水或 boiler 公升數、暖氣時段、電梯是否先走半層。",
      night: 280, cur: "EUR",
      search: "Rome Prati",
    },
    hotel3: {
      name: "4 星 × 2 間",
      note: "西班牙階梯一帶兩間會很貴。",
      night: 250, cur: "EUR",
    },
    high: {
      name: "Hassler／Hotel de Russie × 家庭套房",
      must: true,
      note: "三人加小孩問一間家庭套房，或兩間連通。",
      night: 1200, cur: "EUR",
      aptNight: 650, aptCur: "EUR",
    },
  },
  {
    id: "florence",
    place: "佛羅倫斯 W Florence",
    booked: {
      name: "W Florence",
      addr: "Piazza dell'Unità Italiana 3/4, 50123 Firenze",
      rooms: 2, room: "Deluxe King，24 ㎡",
      total: 1158 * 2, cur: "EUR",
      near: "SMN 車站對面，走路 3–5 分。烏菲茲約 12–15 分、學院美術館約 12 分、主教堂約 6 分。（步行時間是估的）",
      perks: "Amex Fine Hotels：每房每日兩客自助早餐、視房況中午入住、可延到 16:00 退房、每房一次 USD 100 餐飲折抵。已要求高樓層、兩間相鄰。",
      cancel: "2/12 當地時間 18:00 前免費取消，之後每間收 €396。",
    },
    nights: 3,
    inn: "2027-02-12",
    out: "2027-02-15",
    why: "D7–D9　烏菲茲 2/13、大衛 2/14",
    apt: {
      name: "Oltrarno 或 SMN 步行 10 分整套（4 人、2 房）",
      note: "有廚房。Oltrarno 過河叫計程車（可進 ZTL）。同樣問熱水、暖氣、電梯。",
      night: 250, cur: "EUR",
      search: "Florence Oltrarno",
    },
    hotel3: {
      name: "4 星 × 2 間",
      note: "兩間加總通常比整套貴。",
      night: 210, cur: "EUR",
    },
    high: {
      name: "Portrait Firenze／Hotel Savoy × 家庭套房",
      must: true,
      note: "問一間家庭套房或兩間連通。",
      night: 950, cur: "EUR",
      aptNight: 560, aptCur: "EUR",
    },
  },
  {
    id: "venice",
    place: "威尼斯 The Gritti Palace",
    booked: {
      name: "The Gritti Palace",
      addr: "Campo Santa Maria del Giglio, 30124 Venezia",
      rooms: 2, room: "Deluxe King，25–38 ㎡",
      total: 2620 * 2, cur: "EUR",
      near: "大運河邊，水上計程車可直接靠飯店。聖馬可廣場走路約 7 分。1 號線 Giglio 站在旁邊。（步行時間是估的）",
      perks: "Amex Fine Hotels：每房每日早餐、保證 16:00 退房、每房一次 USD 100 餐飲折抵另加 €100 飯店消費額、迷你吧折抵。已要求高樓層、兩間相鄰。",
      cancel: "運通信上寫 2/14 前，房價條款寫抵達前 3 天（2/12）。以 2/12 為準比較安全，請向運通確認。",
    },
    nights: 2,
    inn: "2027-02-15",
    out: "2027-02-17",
    why: "D10–D11　嘉年華後的水城",
    apt: {
      name: "運河整套公寓（2 房／4 人）",
      note: "嘉年華已過，較好訂。最近碼頭 5 分內（進出帶箱時現場叫水上計程車）、盡量有電梯且不要先走半層。問熱水 boiler 與暖氣時段。",
      night: 280, cur: "EUR",
      search: "Venice Cannaregio",
    },
    hotel3: {
      name: "4 星 × 2 間",
      note: "兩間通常比整套貴。",
      night: 280, cur: "EUR",
    },
    high: {
      name: "Gritti／Danieli 家庭套房或 palazzo 整層",
      must: true,
      note: "問家庭套房，不必兩間。",
      night: 1400, cur: "EUR",
      aptNight: 800, aptCur: "EUR",
    },
  },
  {
    id: "milan",
    place: "米蘭 Hilton Milan",
    booked: {
      name: "Hilton Milan",
      addr: "Via Luigi Galvani 12, 20124 Milano",
      near: "Milano Centrale 車站旁，走路約 5–7 分。Serravalle 接駁和 Malpensa Express 都從 Centrale 出發。到杜奧莫坐 M3 四站，到 Montenapoleone 三站。感恩教堂計程車約 15 分。（時間是估的）",
      perks: "房型、間數、含不含早餐還沒登記，拿到確認信再補。",
      cancel: "還沒登記。",
    },
    nights: 4,
    inn: "2027-02-17",
    out: "2027-02-21",
    why: "D12–D15　最後的晚餐、Serravalle、金四角、2/21 早飛",
    apt: {
      name: "杜奧莫／Montenapoleone 整套（2 房／4 人）",
      note: "最後才逛街，袋子隔天托運。2/21 06:50 一台計程車或 Free Now 去 MXP。不要訂太靠 Navigli。",
      night: 260, cur: "EUR",
      search: "Milan Duomo",
    },
    hotel3: {
      name: "4 星 × 2 間",
      note: "Spadari／NH 等級。兩間加總通常比整套貴。",
      night: 220, cur: "EUR",
    },
    high: {
      name: "Park Hyatt × 家庭套房　或　杜奧莫景觀整層",
      must: true,
      note: "金四角旁邊。問一間家庭套房。",
      night: 1200, cur: "EUR",
      aptNight: 620, aptCur: "EUR",
    },
  },
];


function aptTotal(stay) {
  return twd(stay.apt.night * stay.nights, stay.apt.cur);
}
function hotel3Total(stay) {
  return twd(stay.hotel3.night * stay.nights * PARTY.hotelRooms, stay.hotel3.cur);
}
function highHotelTotal(stay) {
  return twd(stay.high.night * stay.nights * PARTY.hotelRooms, stay.high.cur);
}
function highAptTotal(stay) {
  return twd((stay.high.aptNight || stay.high.night) * stay.nights, stay.high.aptCur || stay.high.cur);
}

const BUDGET_ROWS = [
  {
    group: "機票",
    name: "開腳　華航去羅馬 ＋ 長榮回米蘭　3 成人＋1 兒童（估兒童 75%）",
    std: { twd: 62000 * 3 + 46500, note: "兩段單程經濟艙估。2/6 大年初一去程仍旺。" },
    high: { twd: (121636 + 69833) * 3 + Math.round((121636 + 69833) * 0.75), note: "你查的商務：去程羅馬 121,636＋回程米蘭 1,939.81€（約 69,833）。合計約 191,469／成人。小孩先按 75%。" },
  },
  { group: "住宿", name: "羅馬 5 晚", stayId: "rome" },
  { group: "住宿", name: "佛羅倫斯 3 晚", stayId: "florence" },
  { group: "住宿", name: "威尼斯 2 晚", stayId: "venice" },
  { group: "住宿", name: "米蘭 4 晚（最後才逛街）", stayId: "milan" },
  {
    group: "義大利交通",
    name: "Frecciarossa　羅馬⇄拿坡里＋三段北上　四人對號",
    std: { twd: twd(45 * 3 * 5 + 22 * 5, "EUR"), note: "2 等 Super Economy。成人 3、小孩 1 估半價。2/9 羅馬⇄拿坡里、2/12 羅馬→佛羅倫斯、2/15 佛羅倫斯→威尼斯、2/17 威尼斯→米蘭。" },
    high: { twd: twd(95 * 3 * 5 + 48 * 5, "EUR"), note: "Business。家庭意義不大，Standard 即可。" },
  },
  {
    group: "義大利交通",
    name: "城內計程車、拿坡里⇄龐貝、MXP、威尼斯水上計程車",
    std: { twd: twd(20 * 4 + 150 + 110 + 120 * 2, "EUR"), note: "四人一台白計程車。短程約 4 趟、拿坡里車站⇄龐貝來回約 €150（定價約 €70 單程另加過路費）、MXP 一台 €110、威尼斯進出各一艘 €120。" },
    high: { twd: twd(35 * 6 + 200 + 150 + 160 * 2, "EUR"), note: "改 Uber Black、龐貝包車等候。通常比白計程車貴。" },
  },
  {
    group: "義大利交通",
    name: "FCO 計程車、vaporetto 單程、羅馬地鐵、Outlet 接駁",
    std: { twd: twd(60 + 9.5 * 4 + 18 * 4 + 25 * 3 + 12, "EUR"), note: "FCO 定價計程車一台約 €60、威尼斯單程票 €9.50 × 4、羅馬交通、Serravalle 接駁。2/21 改計程車，不計這列。" },
    high: { twd: twd(55 + 45 * 4 + 40 * 4 + 80, "EUR"), note: "FCO 定價計程車一台＋Outlet 私人車" },
  },
  {
    group: "門票",
    name: "威尼斯總督宮＋聖馬可大教堂",
    std: { twd: twd(30 * 3 + 15 + 10 * 4, "EUR"), note: "總督宮兒童先按一張半票。大教堂只買本體，€10 × 4，兒童票價未確認先算全票。" },
    high: { twd: twd(85 * 4, "EUR"), note: "含導覽。舞會不排。" },
  },
  {
    group: "門票",
    name: "烏菲茲＋學院（大衛）",
    std: { twd: twd(29 * 3 + 20 * 3, "EUR"), note: "官方提前票。未滿 18 常免費但仍要預約。兩館不要同一天。" },
    high: { twd: twd(70 * 4, "EUR"), note: "官方小團導覽。Vasari 走廊另計、二月不一定開。" },
  },
  {
    group: "門票",
    name: "梵蒂岡博物館＋競技場聯票",
    std: { twd: twd(25 * 3 + 18 * 3 + 8 * 3, "EUR"), note: "官方。2/8 梵蒂岡週一、2/10 競技場。小孩未滿 18 常免費，仍占名額。" },
    high: { twd: twd(75 * 4 + 45 * 4, "EUR"), note: "官方導覽／早場。不要第三方黃牛。" },
  },
  {
    group: "門票",
    name: "龐貝遺址",
    std: { twd: twd(18 * 3, "EUR"), note: "官方 pompeiisites.org。成人約 €18，未滿 18 常免費仍要預約。計程車已列在交通。" },
    high: { twd: twd(55 * 4, "EUR"), note: "官方導覽。" },
  },
  {
    group: "門票",
    name: "最後的晚餐＋米蘭大教堂屋頂＋聖天使堡",
    std: { twd: twd(15 * 3 + 20 * 4 + 16 * 3, "EUR"), note: "Cenacolo 未滿 18 免費仍要預約，四人同一場。屋頂選電梯。" },
    high: { twd: twd(15 * 3 + 45 * 4 + 30 * 4, "EUR"), note: "加導覽／快速通道" },
  },
  {
    group: "住宿",
    name: "城市稅（入住時另收現金或刷卡）",
    std: { twd: twd(10 * 3 * 5 + 6 * 3 * 4, "EUR"), note: "佛羅倫斯和威尼斯的城市稅已含在訂房總價裡。羅馬五星估每位成人每晚 €10、米蘭估 €6，入住時另收。小孩多半免。" },
    high: { twd: twd(10 * 3 * 5 + 8 * 3 * 3 + 5 * 3 * 2 + 10 * 3 * 4, "EUR"), note: "估。五星每位成人每晚約 €5–10。" },
  },
  {
    group: "餐食",
    name: "14 晚餐食",
    std: { twd: 98000, note: "四人。佛羅倫斯、威尼斯房價含早餐，羅馬不含。普通晚餐，不另排情人節套餐。" },
    high: { twd: 240000, note: "幾乎每餐餐廳。" },
  },
  {
    group: "其他",
    name: "保險、SIM、雜支、緩衝、退稅",
    std: { twd: 22000, note: "四人旅平險＋一張歐遊卡。Outlet 購物另計，不列入。" },
    high: { twd: 60000, note: "取消險＋行李運送" },
  },
];

function bookedOf(row) {
  const s = row.stayId && STAYS.find((x) => x.id === row.stayId);
  return s && s.booked && s.booked.total ? s : null;
}
function rowStd(row) {
  const bk = bookedOf(row);
  if (bk) return twd(bk.booked.total, bk.booked.cur);
  if (row.stayId) return aptTotal(STAYS.find((s) => s.id === row.stayId));
  return row.std.twd;
}
function rowHigh(row) {
  const bk = bookedOf(row);
  if (bk) return twd(bk.booked.total, bk.booked.cur);
  if (row.stayId) return highHotelTotal(STAYS.find((s) => s.id === row.stayId));
  return row.high.twd;
}
function bookedNote(s) {
  return `已訂：${s.booked.name}　${s.booked.rooms} 間 × ${s.nights} 晚，含稅 € ${s.booked.total.toLocaleString("en-US")}`;
}
function rowStdNote(row) {
  const bk = bookedOf(row);
  if (bk) return bookedNote(bk);
  if (row.stayId) {
    const s = STAYS.find((x) => x.id === row.stayId);
    return `${s.apt.name}　${s.nights} 晚 × ${money(s.apt.night, s.apt.cur).split("（")[0].trim()}／套`;
  }
  return row.std.note;
}
function rowHighNote(row) {
  const bk = bookedOf(row);
  if (bk) return bookedNote(bk);
  if (row.stayId) {
    const s = STAYS.find((x) => x.id === row.stayId);
    return `${s.high.name}　${s.nights} 晚 × ${PARTY.hotelRooms} 間 × ${money(s.high.night, s.high.cur).split("（")[0].trim()}`;
  }
  return row.high.note;
}
