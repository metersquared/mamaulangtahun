export interface BirthdayWishItem {
  id: string;
  author?: string;
  message: string;
  photoSrc: string;
  photoAlt: string;
  layout: 'text-left' | 'photo-left';
  photoStyle?: 'square' | 'polaroid';
}

export interface BirthdayCardIllustrations {
  calendarNotepad: string;
  vaseLeaves: string;
  lampBooks: string;
  bedDuvet: string;
  sleepMask: string;
  clawfootTub: string;
  portrait1: string;
  rulerSetSquare: string;
  teapot: string;
  alarmClock: string;
  globe: string;
  buntingPolaroids: string;
  milkBottle: string;
  portrait2: string;
  blanket: string;
  greenSofa: string;
  woodenChair: string;
  buntingBanner: string;
  balloonGreen: string;
  balloonPink: string;
  balloonBlue: string;
  starPastel: string;
  portrait3: string;
  armchairPlant: string;
  pedestalTableGift: string;
  lampBoots: string;
  floorLamp: string;
  giftBox: string;
  vintageBike: string;
  sunhat: string;
  polaroid1: string;
  polaroid2: string;
  polaroid3: string;
}

export interface BirthdayCardStoryQuotes {
  coverQuestion: string;
  coverButtonPrompt: string;
  dateLine1: string;
  dateLine2: string;
  morningRushQuote: string;
  confusedQuote: string;
  giftReadyQuote: string;
  tableHintQuote: string;
  openGiftHeading: string;
  openGiftActionPrompt: string;
  scrollHint: string;
}

export interface DigitalBirthdayCardProps {
  /** Recipient name displayed in "Happy Birthday, {recipientName}!" */
  recipientName?: string;
  /** Main birthday message displayed under the greeting headline */
  birthdayMessage?: string;
  /** Optional override for the greeting prefix (defaults to "Happy Birthday,") */
  greetingPrefix?: string;
  /** Optional overrides for the story quotes & cover text */
  storyQuotes?: Partial<BirthdayCardStoryQuotes>;
  /** Optional custom list of personal wishes & photos at the bottom */
  wishes?: BirthdayWishItem[];
  /** Optional overrides for any placeholder <img> asset path */
  illustrations?: Partial<BirthdayCardIllustrations>;
  /** Optional background music audio file path */
  musicSrc?: string;
  /** Controlled open state (optional) */
  isOpen?: boolean;
  /** Initial open state when uncontrolled (defaults to false) */
  defaultOpen?: boolean;
  /** Callback fired when the card is opened */
  onOpen?: () => void;
  /** Optional extra className on the outer card container */
  className?: string;
}
