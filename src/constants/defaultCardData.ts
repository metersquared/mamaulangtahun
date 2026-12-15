import {
  BirthdayCardIllustrations,
  BirthdayCardStoryQuotes,
  BirthdayWishItem,
} from '../types/birthdayCard';

export const DEFAULT_RECIPIENT_NAME = 'Mama';

export const DEFAULT_BACKGROUND_MUSIC =
  '/assets/music/Sal%20Priadi%20-%20Serta%20Mulia.mp3';

export const DEFAULT_BIRTHDAY_MESSAGE =
  'Walaupun kita gak semua di satu tempat, semoga sehat selalu ya. Terus beraktivitas dan melakukan hal-hal kesukaan mama! Ada beberapa ucapan nih dari kita (kado kita telat nyampenya).';

export const DEFAULT_STORY_QUOTES: BirthdayCardStoryQuotes = {
  coverQuestion: 'Hari ini tanggal berapa ya?',
  coverButtonPrompt: 'Tekan tombol di bawah',
  dateLine1: '15 DESEMBER',
  dateLine2: '2026',
  morningRushQuote: '“Aya, cepeetan kita harus siap-siap!”',
  confusedQuote: '“Ngopo seh”',
  giftReadyQuote: '“Itu kadonya cepetan, mamanya udah disini!”',
  tableHintQuote: '“Itu loh udah di meja di bawah...”',
  openGiftHeading: 'Saatnya buka kado...',
  openGiftActionPrompt: 'Ketuk kado untuk membuka',
  scrollHint: 'Scroll ke bawah untuk liat isinya',
};

export const DEFAULT_ILLUSTRATIONS: BirthdayCardIllustrations = {
  calendarNotepad: '/assets/illustrations/calendar.png',
  vaseLeaves: '/assets/illustrations/plant-vase.png',
  lampBooks: '/assets/illustrations/lamp-books.png',
  bedDuvet: '/assets/illustrations/bed.png',
  sleepMask: '/assets/illustrations/eyecover.png',
  clawfootTub: '/assets/illustrations/bathtub.png',
  portrait1: '/assets/illustrations/arya-head-1.png',
  rulerSetSquare: '/assets/illustrations/ruler.png',
  teapot: '/assets/illustrations/teapot.png',
  alarmClock: '/assets/illustrations/clock.png',
  globe: '/assets/illustrations/globe.png',
  buntingPolaroids: '/assets/illustrations/photos.png',
  milkBottle: '/assets/illustrations/milk.png',
  portrait2: '/assets/illustrations/aya-head.png',
  blanket: '/assets/illustrations/blanket.png',
  greenSofa: '/assets/illustrations/sofa.png',
  woodenChair: '/assets/illustrations/chair.png',
  buntingBanner: '/assets/illustrations/flags.png',
  balloonGreen: '/assets/illustrations/balloon-1.png',
  balloonPink: '/assets/illustrations/balloon-3.png',
  balloonBlue: '/assets/illustrations/balloon-2.png',
  starPastel: '/assets/illustrations/star.png',
  portrait3: '/assets/illustrations/arya-head-2.png',
  armchairPlant: '/assets/illustrations/armchair.png',
  pedestalTableGift: '/assets/illustrations/gift-on-table.png',
  lampBoots: '/assets/illustrations/umbrella-boots.png',
  floorLamp: '/assets/illustrations/lamp.png',
  giftBox: '/assets/illustrations/gift.png',
  vintageBike: '/assets/illustrations/bicycle.png',
  sunhat: '/assets/illustrations/summerhat.png',
  polaroid1: '/assets/illustrations/1.png',
  polaroid2: '/assets/illustrations/2.png',
  polaroid3: '/assets/illustrations/3.png',
};

export const DEFAULT_WISHES: BirthdayWishItem[] = [
  {
    id: 'wish-aya',
    author: 'aya',
    message:
      'makasih mama udah bantuin aku pusingin TA juga dan akademik, mama jangan lupa istirahat juga, doain semoga aku bisa lulus tepat waktu ya biar kita bisa cepet-cepet photoshoot centil wisuda muehehe and aku menghabiskan duit untuk fotografer muehehe!\n\nmama terus bikin hal-hal kreatif dan jalan-jalan ya biar aktif , banyakin main juga sama teman-teman mama soalnya mama orangnya gak suka di rumah doang, jadi terus biarkan jiwa muda mama bereksplorasi hingga tua.\nlove you\n- aya',
    photoSrc: '/assets/illustrations/aya.png',
    photoAlt: 'Aya and Mama motorcycle Polaroid photo',
    layout: 'text-left',
    photoStyle: 'polaroid',
  },
  {
    id: 'wish-ari',
    author: 'ari',
    message:
      '[INI TULISANNYA ARI INI TULISANNYA ARI INI TULISANNYA ARI]',
    photoSrc: '/assets/illustrations/ari.png',
    photoAlt: 'Ari and Mama flower crown Polaroid photo',
    layout: 'photo-left',
    photoStyle: 'polaroid',
  },
  {
    id: 'wish-suami',
    author: 'Suamimu',
    message:
      'Untuk Istriku, di Ulang Tahunmu yang ke-51...Selamat ulang tahun! Terima kasih sudah mau menemaniku, dari rambutku yang masih hitam sampai sekarang yang sudah memutih. Dari saat kita tidak punya apa-apa, sampai Allah beri kita segalanya. Kamu merawat anak-anak kita, merawat aku, tanpa pernah minta balasan.\n\nDi usiamu yang ke-51 ini, aku tidak minta apa-apa lagi sama Allah. Aku hanya minta satu: Allah panjangkan umurmu dalam sehat dan taat, Allah jaga senyummu, dan Allah izinkan aku menua bersamamu, sampai nanti kita sama-sama pulang ke surga-Nya. Selamat ulang tahun sayang! Aku sayang kamu, hari ini, besok, dan sampai akhir hayatku.\n- Suamimu -',
    photoSrc: '/assets/illustrations/papa.png',
    photoAlt: 'Mama and Papa lunch Polaroid photo',
    layout: 'text-left',
    photoStyle: 'polaroid',
  },
];
