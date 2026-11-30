// The day's stories for art/day.html. Every item happened, or was first reported, on Sunday 29 November 2026;
// items that belong to 28 or 30 November are named in the date check instead.
const F = 'font-family="Segoe UI, Arial" font-weight="800"';
const sky = (c) => `<rect width="200" height="64" fill="${c}"/>`;

window.DAY = {
  regions: 11,
  deck: 'Spain swings right · Iran claims 3 tankers hit Hormuz mines · Zelensky offers a front-line ceasefire · Swiss ease arms exports',
  nums: [
    { v: '186', t: 'of 350 seats for Spain\'s right bloc (176 = majority)', c: '#1f4e99' },
    { v: '54.3%', t: 'Swiss yes to easier arms exports', c: '#c8102e' },
    { v: '3', t: 'tankers hit by mines in Hormuz, Iran claims', c: '#b5730b' },
    { v: '140', t: 'Russian drones at Ukraine overnight; 101 downed', c: '#4a4e69' },
    { v: '24', t: 'dead as a school bus falls into a Myanmar ravine', c: '#6a040f' },
    { v: '4th', t: 'Davis Cup in a row for Italy (2–1 Spain)', c: '#1b6e3a' },
  ],

  times: [
    { h: 3.9, at: '03:53', t: 'Long March 6C launch' },
    { h: 11, at: '11:00', t: "Pope's Angelus; Swiss polls shut" },
    { h: 13.3, at: '13:20', t: 'Myanmar bus crash' },
    { h: 15.8, at: '15:47', t: 'Cygnus XL lifts off' },
    { h: 19, at: '19:00', t: "Spain's polls shut" },
    { h: 21.35, at: '21:21', t: 'Shenzhou-23 lands' },
    { h: 22.1, at: '~22:00', t: 'Sánchez concedes' },
  ],
  pins: [[1, -3.7, 40.4], [2, 56.3, 26.6], [3, 30.5, 50.4], [4, 7.4, 46.9], [5, 34.6, 31.5], [6, 69.3, 29.9], [7, 96.1, 21.9],
    [8, 28.5, 11.5], [9, 11.3, 44.5], [10, 51.5, 25.4], [11, 100.5, 41.6], [12, -80.6, 28.4], [13, -72.8, 43.6]],
  pinNames: '1 Madrid 2 Hormuz 3 Kyiv 4 Bern 5 Gaza 6 Kohlu 7 Mandalay 8 Kordofan 9 Bologna 10 Lusail 11 Inner Mongolia 12 Florida 13 Vermont · times UTC · drawings, not photos',
  // Coarse coastlines drawn by hand as [longitude, latitude] points.
  land: [
    [[-165, 68], [-140, 70], [-110, 72], [-85, 70], [-75, 62], [-62, 58], [-55, 52], [-66, 45], [-70, 42], [-76, 35], [-81, 31], [-80, 25], [-84, 30], [-90, 29], [-97, 26], [-97, 21], [-92, 18], [-87, 21], [-88, 15], [-83, 9], [-78, 8], [-86, 12], [-92, 15], [-105, 20], [-110, 24], [-115, 30], [-118, 34], [-124, 40], [-125, 48], [-135, 58], [-150, 60], [-160, 58], [-165, 62]],
    [[-55, 60], [-45, 60], [-20, 70], [-22, 75], [-60, 75], [-70, 75], [-55, 68]],
    [[-78, 8], [-60, 10], [-50, 0], [-35, -5], [-38, -15], [-48, -28], [-58, -38], [-65, -42], [-68, -50], [-74, -50], [-72, -30], [-70, -18], [-76, -14], [-81, -5], [-80, 0]],
    [[-10, 36], [-9, 43], [-2, 44], [-5, 48], [0, 50], [5, 53], [8, 57], [5, 62], [15, 69], [28, 71], [40, 67], [60, 70], [80, 73], [100, 75], [120, 73], [140, 72], [160, 70], [180, 68], [180, 62], [163, 58], [156, 51], [142, 47], [135, 43], [128, 38], [126, 35], [122, 38], [118, 38], [122, 30], [120, 24], [110, 20], [108, 15], [109, 11], [105, 9], [100, 13], [100, 8], [103, 1], [98, 8], [98, 16], [94, 17], [90, 22], [86, 20], [80, 15], [78, 8], [73, 17], [72, 21], [66, 25], [57, 26], [56, 24], [59, 22], [52, 16], [45, 13], [43, 15], [39, 22], [35, 28], [33, 31], [35, 35], [30, 36], [27, 37], [26, 41], [23, 40], [22, 37], [20, 40], [18, 42], [14, 45], [13, 42], [16, 39], [12, 38], [10, 44], [3, 43], [0, 39], [-5, 36]],
    [[-17, 15], [-17, 21], [-13, 28], [-6, 36], [10, 37], [20, 32], [32, 31], [34, 28], [38, 18], [43, 12], [51, 12], [44, 0], [40, -10], [40, -16], [35, -25], [27, -34], [20, -35], [18, -30], [12, -17], [13, -6], [9, 4], [0, 6], [-8, 4], [-13, 8]],
    [[-6, 50], [2, 51], [0, 54], [-3, 59], [-6, 57], [-5, 54]],
    [[114, -22], [122, -18], [130, -12], [137, -12], [142, -11], [146, -19], [153, -25], [150, -37], [140, -38], [131, -31], [115, -34]],
    [[130, 31], [135, 34], [140, 36], [142, 40], [141, 45], [144, 43], [140, 41], [138, 37], [132, 33]],
    [[95, 5], [106, -6], [104, -4], [98, 2]], [[109, 2], [117, 7], [119, 1], [116, -4], [110, -3]], [[106, -6], [114, -8], [106, -7.5]],
    [[172, -34], [178, -38], [174, -41], [166, -46], [172, -41]], [[44, -25], [47, -25], [50, -15], [49, -12], [44, -17]],
  ],

  lead: [
    {
      n: 1, where: 'Madrid · Spain · snap election', tag: 'official',
      head: 'Spain\'s right wins a majority; Sánchez concedes',
      body: '<b>PP 132 + UPN 2 + Vox 52 = 186</b> of 350 seats; PSOE 116. Turnout about 79.5%, the highest since 1982. Sánchez phoned Feijóo and conceded late on Sunday.',
      src: 'Interior Ministry count · Euronews · France24 · AP',
      art: `<svg viewBox="0 0 300 74">
        <rect width="300" height="74" fill="#fdf3d8"/>
        <rect x="8" y="6" width="30" height="20" fill="#aa151b"/><rect x="8" y="11" width="30" height="10" fill="#f1bf00"/>
        <text x="46" y="21" font-size="13" ${F} fill="#16181d">CONGRESS OF DEPUTIES · 350 SEATS</text>
        <rect x="10" y="32" width="107" height="24" fill="#1f5fad"/><rect x="117" y="32" width="41.6" height="24" fill="#5ac035"/>
        <rect x="158.6" y="32" width="38.4" height="24" fill="#b8b0a0"/><rect x="197" y="32" width="93" height="24" fill="#e30613"/>
        <text x="63" y="49" text-anchor="middle" font-size="12" ${F} fill="#fff">PP+UPN 134</text>
        <text x="131" y="49" text-anchor="middle" font-size="10" ${F} fill="#16181d">Vox 52</text>
        <text x="178" y="49" text-anchor="middle" font-size="10" ${F} fill="#16181d">others</text>
        <text x="243" y="49" text-anchor="middle" font-size="12" ${F} fill="#fff">PSOE 116</text>
        <line x1="150.8" y1="28" x2="150.8" y2="62" stroke="#16181d" stroke-width="2.5"/>
        <text x="150.8" y="71" text-anchor="middle" font-size="10" ${F} fill="#16181d">majority 176 · right bloc 186</text>
      </svg>`,
    },
    {
      n: 2, where: 'Strait of Hormuz · Iran', tag: 'claim', badge: '3 TANKERS',
      head: 'Iran\'s Guards say 3 tankers hit mines',
      body: 'Ships not named. Shipping centre JMIC: not confirmed by any authority; US says main lanes are clear. A US jet destroyed an Iranian mine-laying drone boat.',
      src: 'IRGC · JMIC · CENTCOM · Rudaw',
      art: `<svg viewBox="0 0 200 64">${sky('#9cc3d8')}<rect y="40" width="200" height="24" fill="#2a6f97"/>
        <path d="M30 42 h90 l-10 12 h-74z" fill="#3a3a3a"/><rect x="92" y="30" width="18" height="12" fill="#3a3a3a"/>
        <path d="M60 40 q8 -26 18 -4 q6 -18 12 0z" fill="#f77f00"/><path d="M66 40 q6 -14 12 0z" fill="#fcbf49"/>
        <circle cx="150" cy="56" r="6" fill="#16181d"/><circle cx="175" cy="52" r="6" fill="#16181d"/></svg>`,
    },
    {
      n: 3, where: 'Kyiv · Ukraine', tag: 'confirmed', badge: 'CEASEFIRE OFFER',
      head: 'Zelensky ready for a ceasefire on the front line',
      body: '"A very big compromise," he tells Al Jazeera; not recognition of occupied land. Trump calls it progress.',
      src: 'Al Jazeera · Kyiv Post · Meduza',
      art: `<svg viewBox="0 0 200 64">${sky('#e9eef4')}<rect y="0" width="200" height="32" fill="#0057b7"/><rect y="32" width="200" height="32" fill="#ffd700"/>
        <path d="M10 40 q40 -12 80 0 t100 0" fill="none" stroke="#16181d" stroke-width="3" stroke-dasharray="6 4"/>
        <rect x="80" y="10" width="40" height="26" rx="4" fill="#fff"/><text x="100" y="28" text-anchor="middle" font-size="14" ${F} fill="#16181d">STOP</text></svg>`,
    },
  ],

  rows: [[
    {
      n: 4, where: 'Switzerland · referendum', tag: 'official', badge: '54.3% YES',
      head: 'Swiss vote to ease arms exports',
      body: 'Sales to 36 Western partners, not Ukraine. Fireworks curbs pass.',
      src: 'Federal Statistics Office · swissinfo',
      art: `<svg viewBox="0 0 200 64">${sky('#f4ece0')}<rect x="10" y="8" width="48" height="48" rx="4" fill="#da291c"/>
        <rect x="29" y="16" width="10" height="32" fill="#fff"/><rect x="18" y="27" width="32" height="10" fill="#fff"/>
        <rect x="70" y="26" width="120" height="14" rx="7" fill="#cfc6b3"/><rect x="70" y="26" width="65" height="14" rx="7" fill="#1b6e3a"/>
        <line x1="130" y1="20" x2="130" y2="46" stroke="#16181d" stroke-width="2"/></svg>`,
    },
    {
      n: 5, where: 'Jerusalem · Gaza', tag: 'official', badge: 'PILOT APPROVED',
      head: 'Israel backs first Gaza stabilisation force',
      body: 'Cabinet approves a pilot deployment of the force meant to disarm Hamas.',
      src: 'PM\'s office · Times of Israel · CNBC',
      art: `<svg viewBox="0 0 200 64">${sky('#f1e3c4')}<rect y="48" width="200" height="16" fill="#d9b779"/>
        <rect x="30" y="34" width="54" height="16" rx="3" fill="#fff" stroke="#16181d" stroke-width="2"/><circle cx="42" cy="52" r="5" fill="#16181d"/><circle cx="72" cy="52" r="5" fill="#16181d"/>
        <rect x="104" y="34" width="54" height="16" rx="3" fill="#fff" stroke="#16181d" stroke-width="2"/><circle cx="116" cy="52" r="5" fill="#16181d"/><circle cx="146" cy="52" r="5" fill="#16181d"/>
        <path d="M38 34 q10 -12 20 0z" fill="#4a90d9"/><path d="M112 34 q10 -12 20 0z" fill="#4a90d9"/></svg>`,
    },
    {
      n: 6, where: 'Kohlu · Pakistan', tag: 'confirmed', badge: '11 KILLED',
      head: 'Gunmen kill 11 coal miners',
      body: 'Seven were Afghans. No group claimed it; officials blame the BLA.',
      src: 'Police · Dawn · AFP',
      art: `<svg viewBox="0 0 200 64">${sky('#c9a77c')}<path d="M0 64 L60 18 L110 40 L160 10 L200 30 V64z" fill="#7f5539"/>
        <path d="M80 64 v-22 q20 -14 40 0 v22z" fill="#16181d"/><rect x="132" y="48" width="30" height="10" fill="#3a3a3a"/><circle cx="138" cy="60" r="4" fill="#16181d"/><circle cx="156" cy="60" r="4" fill="#16181d"/></svg>`,
    },
    {
      n: 7, where: 'Near Mandalay · Myanmar', tag: 'confirmed', badge: '24 DEAD',
      head: 'School bus falls into a ravine',
      body: '38 pupils and staff on board; 14 hurt, rescue teams say.',
      src: 'Fire services · AP · Al Jazeera',
      art: `<svg viewBox="0 0 200 64">${sky('#a7c957')}<path d="M0 26 h80 L120 64 H0z" fill="#6a994e"/><path d="M80 26 L120 64 H200 V26z" fill="#386641"/>
        <rect x="100" y="34" width="44" height="18" rx="3" fill="#ffb703" transform="rotate(40 122 43)"/></svg>`,
    },
    {
      n: 8, where: 'West Kordofan · Sudan', tag: 'reported', badge: '14 KILLED',
      head: 'Drone strikes kill 14 civilians',
      body: 'Eight in a car, six in a market restaurant, monitors say; the army denies it.',
      src: 'AFP · Sudan Tribune · Xinhua',
      art: `<svg viewBox="0 0 200 64">${sky('#f2cc8f')}<rect y="46" width="200" height="18" fill="#d4a373"/>
        <rect x="40" y="30" width="50" height="18" fill="#bc6c25"/><path d="M36 30 h58 l-6 -8 h-46z" fill="#7f4f24"/>
        <path d="M130 14 h40 M150 14 v8 M138 22 h24" stroke="#16181d" stroke-width="4"/><rect x="144" y="20" width="12" height="6" fill="#16181d"/></svg>`,
    },
  ], [
    {
      n: 9, where: 'Bologna · Italy · tennis', tag: 'confirmed', badge: 'ITALY 2–1',
      head: 'Italy win a 4th straight Davis Cup',
      body: 'Musetti and Vavassori beat Alcaraz and Granollers in the decider.',
      src: 'ITF · BBC Sport',
      art: `<svg viewBox="0 0 200 64">${sky('#2e7d32')}<rect x="20" y="10" width="160" height="44" fill="none" stroke="#fff" stroke-width="2"/>
        <line x1="100" y1="10" x2="100" y2="54" stroke="#fff" stroke-width="3"/><circle cx="140" cy="26" r="6" fill="#d4e157"/>
        <rect x="40" y="18" width="10" height="28" fill="#009246"/><rect x="50" y="18" width="10" height="28" fill="#fff"/><rect x="60" y="18" width="10" height="28" fill="#ce2b37"/></svg>`,
    },
    {
      n: 10, where: 'Lusail · Qatar · Formula 1', tag: 'confirmed', badge: 'P1',
      head: 'Antonelli wins the Qatar Grand Prix',
      body: 'His 10th win of 2026; damaged Russell 2nd, Piastri 3rd.',
      src: 'Formula1.com · Sky Sports',
      art: `<svg viewBox="0 0 200 64">${sky('#1d1d35')}<rect y="44" width="200" height="20" fill="#555"/>
        <path d="M50 46 h90 l10 -8 h-40 l-6 -6 h-30 l-8 6 h-16z" fill="#00a19b"/><circle cx="70" cy="48" r="7" fill="#16181d"/><circle cx="130" cy="48" r="7" fill="#16181d"/>
        <rect x="160" y="10" width="8" height="8" fill="#fff"/><rect x="168" y="18" width="8" height="8" fill="#fff"/><rect x="176" y="10" width="8" height="8" fill="#fff"/></svg>`,
    },
    {
      n: 11, where: 'Inner Mongolia · China', tag: 'official', badge: '21:21 UTC',
      head: 'Shenzhou-23 lands with Pakistan\'s first astronaut',
      body: 'Ends a 189-day mission; first foreign visitor to China\'s station.',
      src: 'Xinhua · Dawn · Space.com',
      art: `<svg viewBox="0 0 200 64">${sky('#13315c')}<rect y="50" width="200" height="14" fill="#c9a77c"/>
        <path d="M100 8 q-36 0 -40 24" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M100 8 q36 0 40 24" fill="none" stroke="#fff" stroke-width="1.5"/>
        <path d="M70 6 q30 -10 60 0z" fill="#e63946"/><path d="M88 34 h24 l-4 14 h-16z" fill="#adb5bd"/>
        <circle cx="30" cy="14" r="1.5" fill="#fff"/><circle cx="170" cy="20" r="1.5" fill="#fff"/></svg>`,
    },
    {
      n: 12, where: 'Cape Canaveral · USA', tag: 'confirmed', badge: '15:47 UTC',
      head: 'Falcon 9 sends Cygnus XL to the ISS',
      body: 'About 5,000 kg of cargo; due at the station on 1 December.',
      src: 'NASA · Space.com',
      art: `<svg viewBox="0 0 200 64">${sky('#8ecae6')}<rect y="54" width="200" height="10" fill="#adb5bd"/>
        <rect x="94" y="10" width="12" height="36" fill="#fff" stroke="#16181d" stroke-width="1.5"/><path d="M94 10 l6 -8 l6 8z" fill="#16181d"/>
        <path d="M92 46 q8 18 16 0z" fill="#f77f00"/><path d="M60 64 q40 -20 80 0z" fill="#e9ecef"/></svg>`,
    },
    {
      n: 13, where: 'Killington · USA · skiing', tag: 'confirmed', badge: '100',
      head: 'Shiffrin\'s 100th slalom podium',
      body: 'Third behind Rast and Colturi; first skier to 100 in one discipline.',
      src: 'FIS · NBC Sports · ESPN',
      art: `<svg viewBox="0 0 200 64">${sky('#eaf4fb')}<path d="M0 64 L200 16 V64z" fill="#fff" stroke="#9ab" stroke-width="1.5"/>
        <circle cx="96" cy="18" r="6" fill="#c1121f"/><path d="M96 24 l-6 14 l12 4" fill="none" stroke="#16181d" stroke-width="4" stroke-linecap="round"/>
        <path d="M74 50 l44 -12" stroke="#c1121f" stroke-width="3"/><path d="M60 30 v26 M140 18 v26" stroke="#1f4e99" stroke-width="3"/></svg>`,
    },
  ]],

  also: [
    { p: 'Ukraine', t: '140 Russian drones overnight, 101 downed', s: 'Air Force' },
    { p: 'Ukraine', t: 'Russian strikes kill 3, one in Zaporizhzhia', s: 'Al Jazeera' },
    { p: 'Russia', t: 'claims 1,017 Ukrainian drones downed', s: 'MoD, claim' },
    { p: 'Russia', t: 'drones hit Togliatti and Nizhnekamsk plants', s: 'Kyiv Post' },
    { p: 'Saudi Arabia', t: 'Houthis claim 5 strikes incl. Jeddah port', s: 'Houthis, claim' },
    { p: 'Pakistan', t: 'army says troops sent to defend Saudis', s: 'France24' },
    { p: 'Israel', t: 'Eisenkot rejects Netanyahu rotation offer', s: 'Washington Post' },
    { p: 'OPEC+', t: 'no 2027 quotas; next decision 6 June', s: 'OPEC, Bloomberg' },
    { p: 'Albania', t: '2nd day of Tirana clashes, 12 hurt', s: 'Jerusalem Post' },
    { p: 'Greece', t: '190 rescued off Crete; "hardest" week', s: 'France24' },
    { p: 'Vatican', t: 'Pope Leo XIV\'s first Advent Angelus', s: 'Vatican News' },
    { p: 'UK', t: 'DWP online services still down after hack', s: 'GOV.UK' },
    { p: 'Moldova', t: 'Stoianoglo wins Gagauzia vote, 58.7%', s: 'CEC' },
    { p: 'Kazakhstan', t: 'local council vote, 58.55% turnout', s: 'CEC' },
    { p: 'Libya', t: 'recalls envoy to Kyiv over Benghazi strike', s: 'Libya Observer' },
    { p: 'DR Congo', t: 'Ebola deaths pass 6,000', s: 'Al Jazeera' },
    { p: 'Bangladesh', t: '2 killed as Awami League lockdown starts', s: 'Dhaka Tribune' },
    { p: 'China', t: 'Long March 6C puts 4 satellites in orbit', s: 'Xinhua' },
    { p: 'N. Korea', t: 'Kim state visit to China announced', s: 'CNN' },
    { p: 'New Zealand', t: 'Luxon opens coalition talks', s: 'RNZ' },
    { p: 'Ecuador', t: 'Quito re-elects mayor Pabel Muñoz', s: 'CNE' },
    { p: 'Brazil', t: 'storm puts Juiz de Fora on top alert', s: 'Agência Brasil' },
    { p: 'Haiti', t: 'Bukele tells gangs to free 4 Salvadorans', s: 'France24' },
    { p: 'USA', t: '6,200+ flight delays on travel Sunday', s: 'FlightAware' },
    { p: 'Pakistan', t: 'Karachi collapse toll rises to 16', s: 'Arab News' },
    { p: 'Japan', t: 'poll puts Takaichi approval at 60%', s: 'Nikkei' },
    { p: 'New York', t: 'Mamdani plans to close Rikers Island', s: 'NYT' },
    { p: 'Golf', t: 'von Dellingshausen wins Australian PGA', s: 'DP World Tour' },
    { p: 'Football', t: 'Arsenal 2–2 Manchester City', s: 'Premier League' },
    { p: 'Rugby', t: 'France beat South Africa 40–34 in final', s: 'ESPN' },
    { p: 'MotoGP', t: 'Raúl Fernández wins Valencia', s: 'MotoGP' },
    { p: 'Chess', t: 'Sindarov beats Gukesh, leads 3–2', s: 'FIDE' },
    { p: 'Cricket', t: 'England beat Australia by 7 runs', s: 'ABC' },
    { p: 'Racing', t: 'Ombudsman wins the Japan Cup', s: 'JRA' },
  ],

  check: 'Not Sunday\'s news, so left out: <b>Sat 28</b> Kunar school blast, LA quake, Algeria vote, Mike Love\'s death · <b>Mon 30</b> chess game 6, Israel\'s death-penalty filing. Shenzhou-23 landed 21:21 UTC Sunday (05:21 Monday in Beijing).',
};
