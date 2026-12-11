/**
 * Character Entrance Choreography Engine (抽籤角色專屬出場動畫系統)
 * Every character in COTE (35 characters) and Sanrio (5 mascots) features
 * an exclusive visual entrance archetype, palette, SVG emblem, Web Audio sound motif,
 * and portrait choreography triggered when selected in the Classroom Random Picker.
 */

const CHARACTER_ENTRANCE_PROFILES = {
  // === COTE Male Roster (17) ===
  ayanokoji: {
    archetype: 'white-room',
    accent: '#ef4444',
    accent2: '#38bdf8',
    bgFrom: '#05080f',
    bgTo: '#1c060c',
    tagline: 'WHITE ROOM // SPECIMEN ZERO',
    portraitAnim: 'cq-ent-portrait-stealth',
    soundNotes: [220, 329.63, 440, 293.66],
    wave: 'sine',
    stepMs: 95
  },
  koenji: {
    archetype: 'golden-spotlight',
    accent: '#fbbf24',
    accent2: '#fde047',
    bgFrom: '#1f1202',
    bgTo: '#3d1d06',
    tagline: 'OUTSIDE THE RULES // SOLO APEX',
    portraitAnim: 'cq-ent-portrait-zoom',
    soundNotes: [523.25, 659.25, 783.99, 1046.5],
    wave: 'triangle',
    stepMs: 70
  },
  nagumo: {
    archetype: 'golden-spotlight',
    accent: '#eab308',
    accent2: '#f97316',
    bgFrom: '#1a0f04',
    bgTo: '#2d0c16',
    tagline: 'STUDENT COUNCIL PRESIDENT // 3-A',
    portraitAnim: 'cq-ent-portrait-rise',
    soundNotes: [392.0, 493.88, 587.33, 783.99],
    wave: 'triangle',
    stepMs: 75
  },
  ryuen: {
    archetype: 'crimson-slash',
    accent: '#dc2626',
    accent2: '#fb7185',
    bgFrom: '#180306',
    bgTo: '#3b0712',
    tagline: 'TYRANT OF 2-C // UNCHAINED',
    portraitAnim: 'cq-ent-portrait-slam',
    soundNotes: [146.83, 196.0, 293.66, 220.0],
    wave: 'sawtooth',
    stepMs: 65
  },
  yagami: {
    archetype: 'white-room',
    accent: '#6366f1',
    accent2: '#f43f5e',
    bgFrom: '#0b0a1f',
    bgTo: '#260b1c',
    tagline: '5TH GENERATION // MIRAGE PROTOCOL',
    portraitAnim: 'cq-ent-portrait-stealth',
    soundNotes: [261.63, 392.0, 493.88, 349.23],
    wave: 'sine',
    stepMs: 85
  },
  hirata: {
    archetype: 'sakura-bloom',
    accent: '#14b8a6',
    accent2: '#5eead4',
    bgFrom: '#041a18',
    bgTo: '#0c2732',
    tagline: 'ORDER KEEPER // HARMONY 2-D',
    portraitAnim: 'cq-ent-portrait-glide',
    soundNotes: [392.0, 493.88, 587.33, 659.25],
    wave: 'sine',
    stepMs: 80
  },
  sudo: {
    archetype: 'crimson-slash',
    accent: '#ea580c',
    accent2: '#fde047',
    bgFrom: '#1c0a03',
    bgTo: '#381207',
    tagline: 'RED DOG HOOP STAR // OVERDRIVE',
    portraitAnim: 'cq-ent-portrait-slam',
    soundNotes: [196.0, 246.94, 293.66, 392.0],
    wave: 'triangle',
    stepMs: 60
  },
  katsuragi: {
    archetype: 'royal-chess',
    accent: '#94a3b8',
    accent2: '#fbbf24',
    bgFrom: '#0d1117',
    bgTo: '#1e1b24',
    tagline: 'IRON FORTRESS // UNBREAKABLE GUARD',
    portraitAnim: 'cq-ent-portrait-rise',
    soundNotes: [196.0, 261.63, 329.63, 392.0],
    wave: 'sine',
    stepMs: 95
  },
  kanzaki: {
    archetype: 'ice-blade',
    accent: '#0284c7',
    accent2: '#7dd3fc',
    bgFrom: '#041322',
    bgTo: '#0b2239',
    tagline: 'COLD TACTICIAN // CLASS 2-B',
    portraitAnim: 'cq-ent-portrait-slash',
    soundNotes: [293.66, 349.23, 440.0, 523.25],
    wave: 'triangle',
    stepMs: 80
  },
  hosen: {
    archetype: 'crimson-slash',
    accent: '#b91c1c',
    accent2: '#f97316',
    bgFrom: '#1b0405',
    bgTo: '#360a0e',
    tagline: 'ROGUE BEAST // CLASS 1-D',
    portraitAnim: 'cq-ent-portrait-slam',
    soundNotes: [130.81, 164.81, 196.0, 146.83],
    wave: 'sawtooth',
    stepMs: 65
  },
  utomiya: {
    archetype: 'crimson-slash',
    accent: '#10b981',
    accent2: '#34d399',
    bgFrom: '#041911',
    bgTo: '#0c2b20',
    tagline: 'MARTIAL ENFORCER // CLASS 1-C',
    portraitAnim: 'cq-ent-portrait-slash',
    soundNotes: [246.94, 329.63, 392.0, 493.88],
    wave: 'triangle',
    stepMs: 70
  },
  yukimura: {
    archetype: 'ice-blade',
    accent: '#3b82f6',
    accent2: '#a5b4fc',
    bgFrom: '#071127',
    bgTo: '#161b3a',
    tagline: 'ACADEMIC PRECISION // 2-D STRATEGIST',
    portraitAnim: 'cq-ent-portrait-glide',
    soundNotes: [329.63, 440.0, 523.25, 659.25],
    wave: 'sine',
    stepMs: 80
  },
  miyake: {
    archetype: 'kinetic-rush',
    accent: '#059669',
    accent2: '#fde047',
    bgFrom: '#041a13',
    bgTo: '#112921',
    tagline: 'ARCHERY PRECISION // TRUE AIM',
    portraitAnim: 'cq-ent-portrait-slash',
    soundNotes: [349.23, 440.0, 523.25, 698.46],
    wave: 'triangle',
    stepMs: 70
  },
  ishizaki: {
    archetype: 'kinetic-rush',
    accent: '#ef4444',
    accent2: '#fbbf24',
    bgFrom: '#1c0809',
    bgTo: '#2e1013',
    tagline: 'VANGUARD RUSH // CLASS 2-C',
    portraitAnim: 'cq-ent-portrait-slam',
    soundNotes: [220.0, 293.66, 349.23, 440.0],
    wave: 'triangle',
    stepMs: 65
  },
  ike: {
    archetype: 'kinetic-rush',
    accent: '#eab308',
    accent2: '#4ade80',
    bgFrom: '#171505',
    bgTo: '#182812',
    tagline: 'SURVIVAL ACE // ISLAND SCOUT',
    portraitAnim: 'cq-ent-portrait-zoom',
    soundNotes: [329.63, 392.0, 523.25, 659.25],
    wave: 'triangle',
    stepMs: 70
  },
  kiriyama: {
    archetype: 'royal-chess',
    accent: '#60a5fa',
    accent2: '#cbd5e1',
    bgFrom: '#091224',
    bgTo: '#1c1528',
    tagline: 'VICE PRESIDENT // COUNTER-COUP',
    portraitAnim: 'cq-ent-portrait-rise',
    soundNotes: [261.63, 329.63, 392.0, 493.88],
    wave: 'sine',
    stepMs: 85
  },
  tsukishiro: {
    archetype: 'white-room',
    accent: '#64748b',
    accent2: '#ef4444',
    bgFrom: '#06070a',
    bgTo: '#1a0a10',
    tagline: 'ACTING DIRECTOR // SYSTEM OVERRIDE',
    portraitAnim: 'cq-ent-portrait-stealth',
    soundNotes: [146.83, 220.0, 261.63, 196.0],
    wave: 'sine',
    stepMs: 100
  },

  // === COTE Female Roster (18) ===
  sakayanagi: {
    archetype: 'royal-chess',
    accent: '#c084fc',
    accent2: '#fde047',
    bgFrom: '#140822',
    bgTo: '#290c20',
    tagline: 'QUEENSIDE GAMBIT // CHECKMATE',
    portraitAnim: 'cq-ent-portrait-rise',
    soundNotes: [392.0, 523.25, 659.25, 783.99],
    wave: 'sine',
    stepMs: 85
  },
  ichinose: {
    archetype: 'sakura-bloom',
    accent: '#f472b6',
    accent2: '#fef08a',
    bgFrom: '#230a18',
    bgTo: '#3b1228',
    tagline: 'RADIANT UNITY // CLASS 2-B',
    portraitAnim: 'cq-ent-portrait-glide',
    soundNotes: [440.0, 554.37, 659.25, 880.0],
    wave: 'sine',
    stepMs: 75
  },
  horikita: {
    archetype: 'ice-blade',
    accent: '#38bdf8',
    accent2: '#f43f5e',
    bgFrom: '#071324',
    bgTo: '#200c1b',
    tagline: 'LONE BLADE // ASCENT OF 2-D',
    portraitAnim: 'cq-ent-portrait-slash',
    soundNotes: [329.63, 493.88, 659.25, 739.99],
    wave: 'triangle',
    stepMs: 75
  },
  amasawa: {
    archetype: 'dual-mask',
    accent: '#f97316',
    accent2: '#ec4899',
    bgFrom: '#200914',
    bgTo: '#36130b',
    tagline: 'PLAYFUL PHANTOM // WHITE ROOM GEN-5',
    portraitAnim: 'cq-ent-portrait-zoom',
    soundNotes: [392.0, 493.88, 622.25, 783.99],
    wave: 'triangle',
    stepMs: 65
  },
  karuizawa: {
    archetype: 'sakura-bloom',
    accent: '#fb7185',
    accent2: '#fbbf24',
    bgFrom: '#240915',
    bgTo: '#331120',
    tagline: 'CROWN OF 2-D // UNBREAKABLE PACT',
    portraitAnim: 'cq-ent-portrait-glide',
    soundNotes: [392.0, 493.88, 659.25, 783.99],
    wave: 'sine',
    stepMs: 75
  },
  shiina: {
    archetype: 'kinetic-rush',
    accent: '#cbd5e1',
    accent2: '#38bdf8',
    bgFrom: '#0d1522',
    bgTo: '#1c182c',
    tagline: 'QUIET READER // HIDDEN INSIGHT',
    portraitAnim: 'cq-ent-portrait-glide',
    soundNotes: [440.0, 523.25, 587.33, 659.25],
    wave: 'sine',
    stepMs: 90
  },
  nanase: {
    archetype: 'kinetic-rush',
    accent: '#38bdf8',
    accent2: '#fde047',
    bgFrom: '#071828',
    bgTo: '#17152e',
    tagline: 'RESOLUTE STRIKE // CLASS 1-D',
    portraitAnim: 'cq-ent-portrait-slash',
    soundNotes: [349.23, 440.0, 587.33, 698.46],
    wave: 'triangle',
    stepMs: 70
  },
  tsubaki: {
    archetype: 'dual-mask',
    accent: '#a78bfa',
    accent2: '#fb7185',
    bgFrom: '#160b24',
    bgTo: '#240c1a',
    tagline: 'SILENT CONDUCTOR // CLASS 1-C',
    portraitAnim: 'cq-ent-portrait-stealth',
    soundNotes: [293.66, 369.99, 440.0, 554.37],
    wave: 'sine',
    stepMs: 85
  },
  ibuki: {
    archetype: 'crimson-slash',
    accent: '#64748b',
    accent2: '#38bdf8',
    bgFrom: '#0c1017',
    bgTo: '#1f0d15',
    tagline: 'LONE WOLF // ROUNDHOUSE EDGE',
    portraitAnim: 'cq-ent-portrait-slash',
    soundNotes: [246.94, 329.63, 369.99, 493.88],
    wave: 'sawtooth',
    stepMs: 65
  },
  kushida: {
    archetype: 'dual-mask',
    accent: '#e11d48',
    accent2: '#f9a8d4',
    bgFrom: '#290714',
    bgTo: '#16040a',
    tagline: 'TWO FACES // VELVET TO CRIMSON',
    portraitAnim: 'cq-ent-portrait-slam',
    soundNotes: [523.25, 659.25, 415.30, 311.13],
    wave: 'triangle',
    stepMs: 75
  },
  matsushita: {
    archetype: 'ice-blade',
    accent: '#f59e0b',
    accent2: '#f43f5e',
    bgFrom: '#190c14',
    bgTo: '#28150b',
    tagline: 'VEILED OBSERVER // 2-D ENIGMA',
    portraitAnim: 'cq-ent-portrait-stealth',
    soundNotes: [329.63, 392.0, 493.88, 587.33],
    wave: 'sine',
    stepMs: 80
  },
  hasebe: {
    archetype: 'sakura-bloom',
    accent: '#ec4899',
    accent2: '#a855f7',
    bgFrom: '#210a1a',
    bgTo: '#250e2b',
    tagline: 'AYANOKOUJI GROUP // LOYAL HEART',
    portraitAnim: 'cq-ent-portrait-glide',
    soundNotes: [392.0, 440.0, 523.25, 659.25],
    wave: 'sine',
    stepMs: 75
  },
  sato: {
    archetype: 'sakura-bloom',
    accent: '#f472b6',
    accent2: '#fb923c',
    bgFrom: '#240b18',
    bgTo: '#311412',
    tagline: 'BRIGHT SPARK // CLASS 2-D',
    portraitAnim: 'cq-ent-portrait-zoom',
    soundNotes: [440.0, 523.25, 659.25, 783.99],
    wave: 'triangle',
    stepMs: 70
  },
  sakura: {
    archetype: 'golden-spotlight',
    accent: '#fb7185',
    accent2: '#f9a8d4',
    bgFrom: '#220a18',
    bgTo: '#2e1024',
    tagline: 'SHUTTER FLASH // SHIZUKU',
    portraitAnim: 'cq-ent-portrait-zoom',
    soundNotes: [523.25, 587.33, 659.25, 880.0],
    wave: 'sine',
    stepMs: 80
  },
  asahina: {
    archetype: 'sakura-bloom',
    accent: '#a855f7',
    accent2: '#fde047',
    bgFrom: '#1a0a24',
    bgTo: '#2c1122',
    tagline: 'LUCKY AMULET // 3-A SENIOR',
    portraitAnim: 'cq-ent-portrait-glide',
    soundNotes: [440.0, 493.88, 659.25, 783.99],
    wave: 'sine',
    stepMs: 75
  },
  shinohara: {
    archetype: 'kinetic-rush',
    accent: '#f43f5e',
    accent2: '#38bdf8',
    bgFrom: '#1f0b15',
    bgTo: '#161b2e',
    tagline: 'CLASS ANCHOR // FRONT LINE',
    portraitAnim: 'cq-ent-portrait-rise',
    soundNotes: [349.23, 440.0, 523.25, 587.33],
    wave: 'triangle',
    stepMs: 75
  },
  chabashira: {
    archetype: 'royal-chess',
    accent: '#dc2626',
    accent2: '#fbbf24',
    bgFrom: '#1a060b',
    bgTo: '#2d0c16',
    tagline: '2-D HOMEROOM // S-SYSTEM JUDGE',
    portraitAnim: 'cq-ent-portrait-rise',
    soundNotes: [220.0, 293.66, 392.0, 523.25],
    wave: 'sine',
    stepMs: 90
  },
  hoshinomiya: {
    archetype: 'golden-spotlight',
    accent: '#ec4899',
    accent2: '#fde047',
    bgFrom: '#26081a',
    bgTo: '#381228',
    tagline: '2-B MENTOR // CHEERY GAMBIT',
    portraitAnim: 'cq-ent-portrait-zoom',
    soundNotes: [493.88, 587.33, 659.25, 880.0],
    wave: 'triangle',
    stepMs: 70
  },

  // === Sanrio Mode Mascots (5) ===
  hello_kitty: {
    archetype: 'sanrio-ribbon',
    name: 'Hello Kitty',
    kana: 'HELLO KITTY',
    image: './assets/images/hello_kitty.png',
    quote: '🎀 帶著滿滿勇氣與微笑，大方上台展現自己吧！',
    accent: '#f43f5e',
    accent2: '#fda4af',
    bgFrom: '#fff1f5',
    bgTo: '#ffe4ec',
    tagline: 'SANRIO RIBBON STAGE',
    portraitAnim: 'cq-ent-portrait-zoom',
    soundNotes: [523.25, 659.25, 783.99, 1046.5],
    wave: 'sine',
    stepMs: 70
  },
  twin_stars: {
    archetype: 'sanrio-starlight',
    name: 'Little Twin Stars',
    kana: 'KIKI & LALA',
    image: './assets/images/twin_stars.png',
    quote: '✨ 星光閃耀！今天最亮眼的課堂之星就是你！',
    accent: '#38bdf8',
    accent2: '#f472b6',
    bgFrom: '#eef7ff',
    bgTo: '#fdf2f8',
    tagline: 'STARLIGHT WISH',
    portraitAnim: 'cq-ent-portrait-glide',
    soundNotes: [587.33, 739.99, 880.0, 1174.66],
    wave: 'sine',
    stepMs: 70
  },
  kuromi: {
    archetype: 'sanrio-kuromi',
    name: 'Kuromi',
    kana: 'KUROMI',
    image: './assets/images/kuromi.png',
    quote: '💜 哼哼～可別小看我喔，這次一定要逆轉亮眼！',
    accent: '#9333ea',
    accent2: '#f472b6',
    bgFrom: '#1f102e',
    bgTo: '#3a143e',
    tagline: 'PUNK HEART FLASH',
    portraitAnim: 'cq-ent-portrait-slam',
    soundNotes: [440.0, 523.25, 659.25, 880.0],
    wave: 'triangle',
    stepMs: 65
  },
  cinnamoroll: {
    archetype: 'sanrio-cloud',
    name: 'Cinnamoroll',
    kana: 'CINNAMOROLL',
    image: './assets/images/cinnamoroll.png',
    quote: '☁️ 乘著軟綿綿的白雲降落，輪到你接棒表現囉！',
    accent: '#0ea5e9',
    accent2: '#bae6fd',
    bgFrom: '#f0f9ff',
    bgTo: '#e0f2fe',
    tagline: 'CLOUD FLIGHT',
    portraitAnim: 'cq-ent-portrait-glide',
    soundNotes: [523.25, 587.33, 783.99, 1046.5],
    wave: 'sine',
    stepMs: 75
  },
  my_melody: {
    archetype: 'sanrio-petal',
    name: 'My Melody',
    kana: 'MY MELODY',
    image: './assets/images/my_melody.png',
    quote: '🌸 溫柔又專心地思考一下，相信一定答得出來！',
    accent: '#ec4899',
    accent2: '#fbcfe8',
    bgFrom: '#fdf2f8',
    bgTo: '#fce7f3',
    tagline: 'SWEET BLOSSOM',
    portraitAnim: 'cq-ent-portrait-glide',
    soundNotes: [493.88, 587.33, 739.99, 987.77],
    wave: 'sine',
    stepMs: 75
  }
};

class CharacterEntranceEngine {
  constructor() {
    this._timer = null;
    this._onComplete = null;
  }

  getAllSupportedIds() {
    return Object.keys(CHARACTER_ENTRANCE_PROFILES);
  }

  _escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  getProfile(charId, isOAA = true, regularScore = 80, studentGender = 'M') {
    if (isOAA) {
      const p = CHARACTER_ENTRANCE_PROFILES[charId] || CHARACTER_ENTRANCE_PROFILES.ayanokoji;
      return { id: charId || 'ayanokoji', ...p, isLight: false };
    }
    const sanrioOrder = ['hello_kitty', 'twin_stars', 'kuromi', 'cinnamoroll', 'my_melody'];
    let key = 'hello_kitty';
    if (CHARACTER_ENTRANCE_PROFILES[charId] && sanrioOrder.includes(charId)) {
      key = charId;
    } else if (regularScore >= 90) {
      key = 'twin_stars';
    } else if (regularScore >= 84) {
      key = 'cinnamoroll';
    } else if (regularScore < 75) {
      key = 'kuromi';
    } else if (studentGender === 'F') {
      key = 'my_melody';
    }
    const profile = CHARACTER_ENTRANCE_PROFILES[key];
    return { id: key, ...profile, isLight: key !== 'kuromi' };
  }

  _buildArchetypeVfxHtml(archetype, accent, accent2) {
    switch (archetype) {
      case 'white-room':
        return `
          <div class="cq-ent-grid-bg" style="--ent-c1:${accent};--ent-c2:${accent2};"></div>
          <div class="cq-ent-scanline" style="background:linear-gradient(90deg,transparent,${accent2},transparent);"></div>
          <svg class="cq-ent-watermark" viewBox="0 0 200 60" aria-hidden="true">
            <polyline points="0,30 45,30 58,10 68,50 78,20 88,38 96,30 200,30" fill="none" stroke="${accent}" stroke-width="2" opacity="0.55"/>
          </svg>
        `;
      case 'royal-chess':
        return `
          <div class="cq-ent-chess-floor" style="--ent-c1:${accent};"></div>
          <svg class="cq-ent-watermark cq-ent-watermark-spin" viewBox="0 0 120 120" aria-hidden="true">
            <polygon points="60,8 106,34 106,86 60,112 14,86 14,34" fill="none" stroke="${accent2}" stroke-width="1.5" opacity="0.45"/>
            <path d="M32 84L38 46L52 60L60 36L68 60L82 46L88 84Z" fill="${accent}" opacity="0.22"/>
          </svg>
        `;
      case 'crimson-slash':
        return `
          <div class="cq-ent-slash cq-ent-slash-1" style="background:linear-gradient(90deg,transparent,${accent},${accent2},transparent);"></div>
          <div class="cq-ent-slash cq-ent-slash-2" style="background:linear-gradient(90deg,transparent,#ffffff,${accent},transparent);"></div>
          <div class="cq-ent-sparks" style="--ent-c1:${accent};--ent-c2:${accent2};"></div>
        `;
      case 'ice-blade':
        return `
          <div class="cq-ent-slash cq-ent-slash-1" style="background:linear-gradient(90deg,transparent,#e0f2fe,${accent},transparent);"></div>
          <svg class="cq-ent-watermark" viewBox="0 0 160 160" aria-hidden="true">
            <polygon points="80,10 115,80 80,150 45,80" fill="none" stroke="${accent}" stroke-width="1.5" opacity="0.4"/>
            <polygon points="10,80 80,45 150,80 80,115" fill="none" stroke="${accent2}" stroke-width="1.2" opacity="0.35"/>
          </svg>
        `;
      case 'golden-spotlight':
        return `
          <div class="cq-ent-beam cq-ent-beam-left" style="--ent-c1:${accent};"></div>
          <div class="cq-ent-beam cq-ent-beam-right" style="--ent-c1:${accent2};"></div>
        `;
      case 'dual-mask':
        return `
          <div class="cq-ent-split-half cq-ent-split-l" style="background:${accent2};"></div>
          <div class="cq-ent-split-half cq-ent-split-r" style="background:${accent};"></div>
          <div class="cq-ent-slash cq-ent-slash-1" style="background:linear-gradient(90deg,transparent,${accent},${accent2},transparent);"></div>
        `;
      case 'kinetic-rush':
        return `
          <div class="cq-ent-speedlines" style="--ent-c1:${accent};--ent-c2:${accent2};"></div>
        `;
      case 'sanrio-starlight':
      case 'sanrio-ribbon':
      case 'sanrio-kuromi':
      case 'sanrio-cloud':
      case 'sanrio-petal':
      case 'sakura-bloom':
      default:
        return `
          <div class="cq-ent-radial-aura" style="background:radial-gradient(circle at 50% 42%, ${accent}44 0%, ${accent2}22 42%, transparent 72%);"></div>
          <div class="cq-ent-petals" aria-hidden="true">
            <span style="--px:12%;--pd:0s;color:${accent2};">✦</span>
            <span style="--px:28%;--pd:0.18s;color:${accent};">✿</span>
            <span style="--px:48%;--pd:0.08s;color:${accent2};">★</span>
            <span style="--px:70%;--pd:0.25s;color:${accent};">✧</span>
            <span style="--px:86%;--pd:0.12s;color:${accent2};">✿</span>
          </div>
        `;
    }
  }

  _playMotifSound(profile) {
    try {
      if (!window.appState?.isSoundEnabled?.()) return;
      const ctx = window.appState.getAudioContext?.();
      if (!ctx) return;
      const notes = profile.soundNotes || [440, 554.37, 659.25];
      const stepSec = (profile.stepMs || 75) / 1000;
      const wave = profile.wave || 'triangle';
      notes.forEach((freq, idx) => {
        const t = ctx.currentTime + idx * stepSec;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.065, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.26);
      });
    } catch (e) {}
  }

  play({ student, classId, rankInfo = {}, isOAA = true, onComplete = null } = {}) {
    if (!student) {
      if (typeof onComplete === 'function') onComplete();
      return;
    }
    this.close(false);
    this._onComplete = typeof onComplete === 'function' ? onComplete : null;

    const studentGender = student.gender || rankInfo.gender || 'M';
    const genderRank = rankInfo.genderRank || 1;
    const regularScore = Number(rankInfo.regularScore ?? 80);
    const coteChar = window.appState?.getCoteCharacterByGenderAndRank
      ? window.appState.getCoteCharacterByGenderAndRank(studentGender, genderRank)
      : (window.appState?.coteSilhouettes?.[0] || null);

    const charId = isOAA ? (coteChar?.id || 'ayanokoji') : null;
    const profile = this.getProfile(charId, isOAA, regularScore, studentGender);
    const portraitSrc = isOAA ? (coteChar?.image || './assets/cote/official/ayanokoji_full.webp') : profile.image;
    const charDisplayName = isOAA ? (coteChar?.name || '綾小路 清隆') : profile.name;
    const charKana = isOAA ? (coteChar?.kana || profile.tagline) : profile.kana;
    const quoteText = isOAA ? (coteChar?.subQuote || coteChar?.shoutedQuote || '') : profile.quote;
    const cleanStudentName = window.cqCleanStudentName ? window.cqCleanStudentName(student.name, student.seatNo) : student.name;
    const seatLabel = `${String(student.seatNo).padStart(2, '0')} 號`;

    const isLight = Boolean(profile.isLight);
    const stage = document.createElement('div');
    stage.id = 'picker-character-entrance-stage';
    stage.setAttribute('role', 'dialog');
    stage.setAttribute('aria-label', '角色專屬抽籤出場動畫');
    stage.dataset.characterId = profile.id;
    stage.dataset.archetype = profile.archetype;
    stage.className = 'fixed inset-0 z-[9995] flex items-center justify-center p-3 sm:p-6 overflow-hidden select-none cursor-pointer';
    stage.style.background = `linear-gradient(135deg, ${profile.bgFrom} 0%, ${profile.bgTo} 100%)`;
    stage.onclick = () => this.close(true);

    stage.innerHTML = `
      ${this._buildArchetypeVfxHtml(profile.archetype, profile.accent, profile.accent2)}
      <div class="cq-ent-card relative z-10 w-full max-w-2xl rounded-3xl border-2 p-4 sm:p-7 shadow-2xl overflow-hidden ${isLight ? 'bg-white/92 text-slate-900 border-pink-300' : 'bg-[#14070e]/90 text-white border-amber-400/70'}"
           style="--ent-c1:${profile.accent};--ent-c2:${profile.accent2};">
        <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
          <!-- Character Full Portrait with Exclusive Entrance Motion -->
          <div class="sm:col-span-5 flex items-center justify-center relative">
            <div class="w-40 h-52 sm:w-48 sm:h-64 rounded-2xl border overflow-hidden flex items-center justify-center relative ${isLight ? 'bg-gradient-to-b from-pink-50 to-white border-pink-200' : 'bg-gradient-to-b from-black/70 to-[#240a16] border-amber-500/45'}">
              <img src="${this._escapeHtml(portraitSrc)}" alt="${this._escapeHtml(charDisplayName)}"
                class="cq-ent-portrait ${profile.portraitAnim} w-full h-full object-contain object-top p-1.5 drop-shadow-[0_6px_18px_rgba(0,0,0,0.65)]">
            </div>
          </div>

          <!-- Winner & Character Presentation -->
          <div class="sm:col-span-7 flex flex-col justify-center text-center sm:text-left min-w-0 space-y-2.5">
            <div class="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black tracking-wider border"
                style="background:${profile.accent}22;color:${isLight ? '#be185d' : profile.accent2};border-color:${profile.accent}66;">
                ${this._escapeHtml(profile.tagline)}
              </span>
            </div>

            <div>
              <div class="text-[11px] font-mono tracking-widest uppercase opacity-75">${this._escapeHtml(charKana)}</div>
              <div class="text-lg sm:text-2xl font-black tracking-wide" style="color:${isLight ? '#db2777' : profile.accent2};">
                ${this._escapeHtml(charDisplayName)}
              </div>
            </div>

            ${quoteText ? `
              <p class="text-xs sm:text-sm font-bold leading-relaxed italic px-3 py-2 rounded-xl border ${isLight ? 'bg-pink-50/90 border-pink-200 text-slate-700' : 'bg-black/40 border-white/10 text-amber-100/95'}">
                ${this._escapeHtml(quoteText)}
              </p>
            ` : ''}

            <!-- Picked Student Callout -->
            <div class="cq-ent-winner-banner rounded-2xl p-3 border-2 ${isLight ? 'bg-gradient-to-r from-pink-50 to-amber-50 border-pink-400' : 'bg-gradient-to-r from-[#280b18] to-[#1a0a14] border-amber-400'} shadow-md">
              <div class="text-[11px] font-black uppercase tracking-wider ${isLight ? 'text-pink-600' : 'text-amber-300'}">
                🎯 抽中同學
              </div>
              <div class="text-xl sm:text-3xl font-black mt-0.5 flex flex-wrap items-baseline justify-center sm:justify-start gap-2">
                <span class="font-mono">${this._escapeHtml(seatLabel)}</span>
                <span>${this._escapeHtml(cleanStudentName)}</span>
              </div>
            </div>

            <div class="pt-1 flex items-center justify-center sm:justify-between gap-2 text-xs">
              <span class="opacity-65 hidden sm:inline">點擊畫面任意處立即繼續</span>
              <button type="button" onclick="event.stopPropagation(); window.characterEntrance.close(true)"
                class="min-h-[36px] px-4 py-1.5 rounded-xl font-black text-white shadow-md cursor-pointer transition active:scale-95"
                style="background:linear-gradient(135deg, ${profile.accent}, ${profile.accent2 === '#ffffff' ? '#be123c' : profile.accent});">
                進入抽籤結果 ➔
              </button>
            </div>
          </div>
        </div>

        <!-- Auto-advance countdown bar -->
        <div class="mt-3 h-1 w-full rounded-full overflow-hidden ${isLight ? 'bg-pink-100' : 'bg-white/10'}">
          <div class="cq-ent-countdown-bar h-full rounded-full" style="background:linear-gradient(90deg, ${profile.accent}, ${profile.accent2});"></div>
        </div>
      </div>
    `;

    document.body.appendChild(stage);
    this._playMotifSound(profile);

    this._timer = setTimeout(() => {
      this.close(true);
    }, 2500);
  }

  close(runCallback = true) {
    if (this._timer) {
      clearTimeout(this._timer);
      this._timer = null;
    }
    const stage = document.getElementById('picker-character-entrance-stage');
    if (stage) stage.remove();
    const cb = this._onComplete;
    this._onComplete = null;
    if (runCallback && typeof cb === 'function') {
      try {
        cb();
      } catch (e) {
        console.warn('CharacterEntrance onComplete error:', e);
      }
    }
  }
}

window.characterEntrance = new CharacterEntranceEngine();
