import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Volume2, VolumeX } from 'lucide-react';
import {
  DEFAULT_BACKGROUND_MUSIC,
  DEFAULT_BIRTHDAY_MESSAGE,
  DEFAULT_ILLUSTRATIONS,
  DEFAULT_RECIPIENT_NAME,
  DEFAULT_STORY_QUOTES,
  DEFAULT_WISHES,
} from '../constants/defaultCardData';
import { DigitalBirthdayCardProps } from '../types/birthdayCard';
import { ConfettiBurst } from './ConfettiBurst';
import { PlaceholderImage } from './PlaceholderImage';

export function DigitalBirthdayCard({
  recipientName = DEFAULT_RECIPIENT_NAME,
  birthdayMessage = DEFAULT_BIRTHDAY_MESSAGE,
  greetingPrefix = 'Happy Birthday,',
  storyQuotes,
  wishes = DEFAULT_WISHES,
  illustrations,
  musicSrc = DEFAULT_BACKGROUND_MUSIC,
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpen,
  className = '',
}: DigitalBirthdayCardProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const [confettiCount, setConfettiCount] = useState(defaultOpen ? 1 : 0);
  const [musicStarted, setMusicStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const dateRevealRef = useRef<HTMLElement | null>(null);
  const greetingRevealRef = useRef<HTMLElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasPlayedRef = useRef(false);
  const userPausedRef = useRef(false);

  const isOpened = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const prevOpenRef = useRef(isOpened);

  const startBackgroundMusic = useCallback(() => {
    if (hasPlayedRef.current || userPausedRef.current) return;
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.65;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          hasPlayedRef.current = true;
          setMusicStarted(true);
          setIsPlaying(true);
        })
        .catch(() => {
          // Browser blocked autoplay on non-gesture scroll; will retry on next interaction
        });
    }
  }, []);

  const toggleBackgroundMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      audio.volume = 0.65;
      audio
        .play()
        .then(() => {
          hasPlayedRef.current = true;
          setMusicStarted(true);
          setIsPlaying(true);
        })
        .catch(() => {});
    }
  };

  useEffect(() => {
    const handleScrollTrigger = () => {
      if (window.scrollY > 8) {
        startBackgroundMusic();
      }
    };

    const handleGestureScroll = () => {
      startBackgroundMusic();
    };

    const handleKeyScroll = (e: KeyboardEvent) => {
      if (['ArrowDown', 'PageDown', 'Space', ' '].includes(e.key)) {
        startBackgroundMusic();
      }
    };

    window.addEventListener('scroll', handleScrollTrigger, { passive: true });
    window.addEventListener('wheel', handleGestureScroll, { passive: true });
    window.addEventListener('touchmove', handleGestureScroll, { passive: true });
    window.addEventListener('keydown', handleKeyScroll);

    return () => {
      window.removeEventListener('scroll', handleScrollTrigger);
      window.removeEventListener('wheel', handleGestureScroll);
      window.removeEventListener('touchmove', handleGestureScroll);
      window.removeEventListener('keydown', handleKeyScroll);
    };
  }, [startBackgroundMusic]);

  useEffect(() => {
    if (!prevOpenRef.current && isOpened) {
      setConfettiCount((prev) => prev + 1);
      window.setTimeout(() => {
        greetingRevealRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 220);
    }
    prevOpenRef.current = isOpened;
  }, [isOpened]);

  const quotes = { ...DEFAULT_STORY_QUOTES, ...storyQuotes };
  const assets = { ...DEFAULT_ILLUSTRATIONS, ...illustrations };

  const handleScrollToDate = () => {
    startBackgroundMusic();
    dateRevealRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleOpenGift = () => {
    startBackgroundMusic();
    if (!isOpened) {
      if (controlledOpen === undefined) {
        setInternalOpen(true);
      }
      onOpen?.();
    } else {
      setConfettiCount((prev) => prev + 1);
      greetingRevealRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <>
      <audio ref={audioRef} src={musicSrc} loop preload="auto" />

      {musicStarted && (
        <button
          type="button"
          onClick={toggleBackgroundMusic}
          aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
          title={isPlaying ? 'Pause music' : 'Play music'}
          className="fixed left-3 top-3 z-40 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4CBB8] bg-[#FAF7F0]/95 text-[#35271D] shadow-sm backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B3423]"
        >
          {isPlaying ? (
            <Volume2 className="h-4 w-4" />
          ) : (
            <VolumeX className="h-4 w-4" />
          )}
        </button>
      )}

      <ConfettiBurst triggerKey={confettiCount} originY={0.44} />

      <article
        aria-label={`Digital birthday card for ${recipientName}`}
        className={`relative mx-auto w-full max-w-[460px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1040px] overflow-hidden bg-white shadow-[0_24px_64px_-16px_rgba(62,48,32,0.24)] sm:rounded-[24px] ${className}`}
      >
        {/* 1. COVER SECTION */}
        <section
          aria-label="Birthday card cover"
          className="relative flex min-h-[620px] sm:min-h-[680px] lg:min-h-[720px] flex-col items-center justify-between bg-gradient-to-b from-[#DFD8BE] via-[#DDD5BA] to-[#D8CFAF] px-6 py-16 lg:py-20 text-center"
        >
          <h1 className="font-card-display text-balance text-[23px] sm:text-[28px] lg:text-[38px] leading-snug tracking-wide text-[#35271D]">
            {quotes.coverQuestion}
          </h1>

          <motion.button
            type="button"
            onClick={handleScrollToDate}
            whileHover={{ scale: 1.03, rotate: -1 }}
            whileTap={{ scale: 0.97 }}
            aria-label="Scroll down to reveal the date"
            className="group relative my-6 cursor-pointer rounded-xl p-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4B3423]"
          >
            <PlaceholderImage
              src={assets.calendarNotepad}
              alt="Vintage wall calendar notepad illustration"
              className="h-auto w-40 sm:w-[300px] lg:w-[400px] select-none drop-shadow-[0_12px_20px_rgba(75,52,35,0.22)] transition-transform duration-200"
            />
          </motion.button>

          <div className="flex flex-col items-center gap-4 lg:gap-5">
            <p className="font-card-display text-[21px] sm:text-[24px] lg:text-[32px] tracking-wide text-[#35271D]">
              {quotes.coverButtonPrompt}
            </p>

            <motion.button
              type="button"
              onClick={handleScrollToDate}
              aria-label="Scroll down to reveal the date"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              className="flex h-11 w-11 lg:h-14 lg:w-14 cursor-pointer items-center justify-center rounded-full bg-[#4B3423] text-[#F6E9C9] shadow-[0_6px_16px_rgba(75,52,35,0.32)] ring-4 ring-[#4B3423]/15 transition-colors hover:bg-[#3A2719] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4B3423]"
            >
              <ChevronDown className="h-5 w-5 lg:h-6 lg:w-6" />
            </motion.button>
          </div>
        </section>

        {/* 2. DATE REVEAL SECTION */}
        <section
          ref={dateRevealRef}
          aria-label="Birthday date reveal"
          className="relative flex min-h-[430px] lg:min-h-[540px] flex-col items-center justify-center bg-gradient-to-b from-[#D8CFAF] via-[#DFD8BE] to-[#FCFBF7] px-6 py-24 lg:py-32 text-center"
        >
          <PlaceholderImage
            src={assets.vaseLeaves}
            alt="Terracotta vase with leaves illustration"
            className="pointer-events-none absolute -left-10 lg:-left-8 top-4 lg:top-6 w-50 sm:w-[300px] lg:w-[400px] select-none"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center gap-4 lg:gap-6"
          >
            <p className="font-card-display text-[36px] sm:text-[46px] lg:text-[64px] leading-none tracking-wider text-[#6D1A1A]">
              {quotes.dateLine1}
            </p>
            <p className="font-card-display text-[36px] sm:text-[46px] lg:text-[64px] leading-none tracking-wider text-[#6D1A1A]">
              {quotes.dateLine2}
            </p>
          </motion.div>

          <PlaceholderImage
            src={assets.lampBooks}
            alt="Table lamp, stacked books, and coffee mug illustration"
            className="pointer-events-none absolute -right-2 lg:right-4 -bottom-10 lg:-bottom-14 z-10 w-50 sm:w-[300px] lg:w-[400px] select-none"
          />
        </section>

        {/* 3. MORNING WAKE-UP SCENE */}
        <section className="relative bg-[#FCFBF7] pt-8 pb-6 lg:pt-14 lg:pb-12">
          <div className="flex items-start justify-between pr-8 lg:pr-24">
            <PlaceholderImage
              src={assets.bedDuvet}
              alt="Cozy rumpled bed duvet illustration"
              className="-ml-6 lg:-ml-4 w-40 sm:w-[300px] lg:w-[400px] select-none"
            />
            <PlaceholderImage
              src={assets.sleepMask}
              alt="Sleep eye mask illustration"
              className="mr-12 lg:mr-36 mt-4 lg:mt-10 w-40 sm:w-[300px] lg:w-[400px] select-none"
            />
          </div>

          <p className="font-card-display relative z-10 -mt-2 lg:-mt-8 pl-24 sm:pl-36 lg:pl-56 pr-6 lg:pr-16 text-center text-[21px] sm:text-[26px] lg:text-[34px] leading-snug text-[#2E2118]">
            {quotes.morningRushQuote}
          </p>

          <div className="mt-4 lg:mt-8 flex items-end justify-between pr-6 lg:pr-20">
            <PlaceholderImage
              src={assets.clawfootTub}
              alt="Vintage clawfoot bathtub with bubbles illustration"
              className="-ml-6 lg:-ml-4 w-40 sm:w-[300px] lg:w-[400px] select-none"
            />
            <PlaceholderImage
              src={assets.portrait1}
              alt="Family member portrait placeholder 1"
              className="mb-2 w-40 sm:w-[300px] lg:w-[400px] select-none drop-shadow-sm"
            />
          </div>
        </section>

        {/* 4. GETTING READY RUSH SCENE */}
        <section className="relative bg-white py-6 lg:py-10">
          <div className="flex items-start justify-between">
            <div className="flex flex-col items-start">
              <PlaceholderImage
                src={assets.rulerSetSquare}
                alt="Ruler and set square stationery illustration"
                className="-ml-5 lg:-ml-2 mt-2 w-40 sm:w-[300px] lg:w-[400px] select-none"
              />
              <PlaceholderImage
                src={assets.teapot}
                alt="Pastel heart teapot illustration"
                className="-ml-6 lg:-ml-4 -mt-6 w-40 sm:w-[300px] lg:w-[400px] select-none opacity-20"
              />
            </div>
            <div className="flex flex-col items-end pr-3 lg:pr-8">
              <PlaceholderImage
                src={assets.alarmClock}
                alt="Retro blue alarm clock illustration"
                className="w-40 sm:w-[300px] lg:w-[400px] select-none"
              />
              <PlaceholderImage
                src={assets.globe}
                alt="Pastel vintage globe illustration"
                className="-mt-6 w-40 sm:w-[300px] lg:w-[400px] select-none opacity-80"
              />
            </div>
          </div>
        </section>

        {/* 5. LIVING ROOM / "NGOPO SEH" SCENE */}
        <section className="relative bg-white pt-2 pb-6 lg:pb-12">
          <PlaceholderImage
            src={assets.buntingPolaroids}
            alt="Clothesline with hanging mini art cards illustration"
            className="-ml-2 lg:ml-6 w-72 sm:w-96 lg:w-[520px] select-none"
          />

          <div className="relative mt-1 lg:mt-4 flex items-center justify-between pl-12 sm:pl-24 lg:pl-40 pr-2 lg:pr-10">
            <p className="font-card-display relative z-10 text-[22px] sm:text-[28px] lg:text-[36px] text-[#2E2118]">
              {quotes.confusedQuote}
            </p>
            <div className="relative flex items-center justify-end">
              <PlaceholderImage
                src={assets.blanket}
                alt="Cozy white blanket illustration"
                className="pointer-events-none absolute -right-6 -top-10 w-40 sm:w-[300px] lg:w-[400px] select-none opacity-75"
              />
              <PlaceholderImage
                src={assets.portrait2}
                alt="Family member portrait placeholder 2"
                className="relative z-10 w-40 sm:w-[300px] lg:w-[400px] select-none"
              />
            </div>
          </div>

          <PlaceholderImage
            src={assets.milkBottle}
            alt="Glass milk bottle illustration"
            className="-mt-12 lg:-mt-20 -ml-6 lg:-ml-4 w-40 sm:w-[300px] lg:w-[400px] select-none"
          />

          <div className="mt-2 lg:mt-4 flex items-start justify-between">
            <PlaceholderImage
              src={assets.greenSofa}
              alt="Lime green tufted sofa illustration"
              className="-ml-8 lg:-ml-4 w-40 sm:w-[300px] lg:w-[400px] select-none"
            />
            <PlaceholderImage
              src={assets.woodenChair}
              alt="Wooden dining chair illustration"
              className="-mr-6 lg:-mr-2 mt-8 lg:mt-12 w-40 sm:w-[300px] lg:w-[400px] select-none"
            />
          </div>
        </section>

        {/* 6. SURPRISE PREP & BALLOONS SCENE */}
        <section className="relative bg-white pt-6 pb-8 lg:pt-10 lg:pb-14">
          <div className="relative flex items-start justify-between pl-6 sm:pl-12 lg:pl-16 pr-0">
            <p className="font-card-display z-10 max-w-[230px] sm:max-w-[340px] lg:max-w-[440px] text-[20px] sm:text-[26px] lg:text-[34px] leading-snug text-[#2E2118]">
              {quotes.giftReadyQuote}
            </p>
            <PlaceholderImage
              src={assets.buntingBanner}
              alt="Pastel triangular party bunting illustration"
              className="-mr-6 -mt-6 w-40 sm:w-[300px] lg:w-[400px] rotate-6 select-none"
            />
          </div>

          <div className="relative mt-2 min-h-[460px] sm:min-h-[640px] lg:min-h-[820px]">
            <PlaceholderImage
              src={assets.starPastel}
              alt="Pastel star illustration"
              className="pointer-events-none absolute -left-4 lg:left-2 top-0 w-40 sm:w-[300px] lg:w-[400px] select-none"
            />
            <PlaceholderImage
              src={assets.balloonGreen}
              alt="Sage green balloon illustration"
              className="pointer-events-none absolute left-[24%] top-8 w-40 sm:w-[300px] lg:w-[400px] select-none"
            />
            <PlaceholderImage
              src={assets.portrait3}
              alt="Smiling family member portrait placeholder 3"
              className="pointer-events-none absolute right-2 lg:right-8 -top-4 w-40 sm:w-[300px] lg:w-[400px] select-none"
            />
            <PlaceholderImage
              src={assets.buntingBanner}
              alt="Second pastel party bunting illustration"
              className="pointer-events-none absolute -left-8 lg:-left-4 top-48 sm:top-64 lg:top-80 w-40 sm:w-[300px] lg:w-[400px] -rotate-6 select-none"
            />
            <PlaceholderImage
              src={assets.balloonPink}
              alt="Dusty pink balloon illustration"
              className="pointer-events-none absolute right-2 lg:right-8 top-48 sm:top-64 lg:top-80 w-40 sm:w-[300px] lg:w-[400px] select-none"
            />
            <PlaceholderImage
              src={assets.balloonBlue}
              alt="Sky blue balloon illustration"
              className="pointer-events-none absolute -left-4 lg:left-4 bottom-8 w-40 sm:w-[300px] lg:w-[400px] select-none"
            />
            <PlaceholderImage
              src={assets.starPastel}
              alt="Pastel star accent illustration"
              className="pointer-events-none absolute bottom-0 left-[26%] w-40 sm:w-[300px] lg:w-[400px] select-none"
            />
            <PlaceholderImage
              src={assets.starPastel}
              alt="Pastel star corner accent illustration"
              className="pointer-events-none absolute -right-6 lg:right-0 bottom-0 w-40 sm:w-[300px] lg:w-[400px] select-none"
            />
          </div>
        </section>

        {/* 7. LIVING ROOM TABLE & GIFT TRANSITION */}
        <section className="relative bg-gradient-to-b from-white via-[#F4F5EA] to-[#C8CE8C] pt-6 pb-4 lg:pt-12 lg:pb-8">
          <p className="font-card-display px-6 pb-6 lg:pb-10 text-center text-[20px] sm:text-[26px] lg:text-[34px] text-[#2E2118]">
            {quotes.tableHintQuote}
          </p>

          <div className="relative flex items-end justify-between">
            <PlaceholderImage
              src={assets.armchairPlant}
              alt="Cozy armchair and potted plant illustration"
              className="-ml-10 sm:-ml-16 lg:-ml-12 shrink-0 w-40 sm:w-[300px] lg:w-[400px] select-none"
            />
            <PlaceholderImage
              src={assets.pedestalTableGift}
              alt="Wooden pedestal table with wrapped gift box illustration"
              className="z-10 -mx-16 sm:-mx-28 lg:-mx-32 shrink-0 w-40 sm:w-[300px] lg:w-[400px] select-none"
            />
            <div className="relative -mr-10 sm:-mr-16 lg:-mr-12 flex shrink-0 items-end">
              <PlaceholderImage
                src={assets.lampBoots}
                alt="Rain boots with yellow umbrella illustration"
                className="relative z-10 -mr-28 sm:-mr-48 lg:-mr-64 shrink-0 w-40 sm:w-[300px] lg:w-[400px] select-none"
              />
              <PlaceholderImage
                src={assets.floorLamp}
                alt="Tall floor lamp illustration"
                className="shrink-0 w-40 sm:w-[300px] lg:w-[400px] select-none"
              />
            </div>
          </div>
        </section>

        {/* 8. GIFT OPENING CALLOUT SECTION (CLICK-TO-OPEN REVEAL) */}
        <section
          aria-label="Open the birthday gift"
          className={`relative flex flex-col items-center bg-gradient-to-b from-[#C8CE8C] via-[#D7DCA0] ${
            isOpened ? 'to-[#F7F9EE] pb-6 lg:pb-10' : 'to-[#DCE0A8] pb-20 lg:pb-28 min-h-[420px] lg:min-h-[520px] justify-center'
          } px-6 pt-12 lg:pt-16 text-center`}
        >
          <p className="font-card-display text-[22px] sm:text-[28px] lg:text-[36px] text-[#352E1E]">
            {quotes.openGiftHeading}
          </p>

          <motion.button
            type="button"
            onClick={handleOpenGift}
            aria-expanded={isOpened}
            whileHover={{ scale: 1.06, rotate: -2 }}
            whileTap={{ scale: 0.94 }}
            aria-label={
              isOpened
                ? 'Replay celebratory confetti and scroll to greeting'
                : 'Click gift box to open birthday greeting and wishes'
            }
            className="group relative my-5 lg:my-8 cursor-pointer rounded-2xl p-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4B3423]"
          >
            <PlaceholderImage
              src={assets.giftBox}
              alt="Cream gift box with sage green ribbon bow illustration"
              className="w-40 sm:w-[300px] lg:w-[400px] select-none drop-shadow-md transition-transform duration-200"
            />
          </motion.button>

          <p className="font-card-display mt-2 text-[20px] sm:text-[24px] lg:text-[32px] text-[#352E1E]">
            {isOpened ? quotes.scrollHint : quotes.openGiftActionPrompt}
          </p>

          {isOpened && (
            <div className="mt-6 lg:mt-8 flex w-full justify-end lg:pr-8">
              <PlaceholderImage
                src={assets.vintageBike}
                alt="Vintage mint bicycle with wicker basket illustration"
                className="-mr-8 lg:-mr-4 w-40 sm:w-[300px] lg:w-[400px] select-none"
              />
            </div>
          )}
        </section>

        {/* REVEALED BIRTHDAY GREETING & WISHES */}
        <AnimatePresence initial={false}>
          {isOpened && (
            <motion.div
              key="gift-reveal-content"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* 9. MAIN BIRTHDAY GREETING & POLAROID TRIO */}
              <section
                ref={greetingRevealRef}
                aria-label="Birthday greeting and photo memories"
                className="relative bg-gradient-to-b from-[#F7F9EE] via-[#DBE9F7] to-[#CEE1F5] px-5 sm:px-10 lg:px-16 pt-8 lg:pt-14 pb-8 lg:pb-14"
              >
                <div className="relative z-10 text-center">
                  <h2 className="font-card-display text-balance text-[32px] sm:text-[42px] lg:text-[54px] leading-tight text-[#3B261C]">
                    {greetingPrefix} {recipientName}!
                  </h2>
                  <p className="font-card-hand mx-auto mt-3 lg:mt-5 max-w-[330px] sm:max-w-[480px] lg:max-w-[620px] whitespace-pre-line text-[16px] sm:text-[18px] lg:text-[22px] leading-[1.48] text-[#2B221B]">
                    {birthdayMessage}
                  </p>
                </div>

                <PlaceholderImage
                  src={assets.sunhat}
                  alt="Straw sunhat with blue ribbon illustration"
                  className="pointer-events-none relative z-10 -ml-10 lg:-ml-12 -mt-2 w-40 sm:w-[300px] lg:w-[400px] select-none"
                />

                {/* 3 Overlapping Polaroids */}
                <div className="relative -mt-12 sm:-mt-20 lg:-mt-28 flex items-center justify-center pb-4 lg:pb-8">
                  <figure className="z-10 -mr-10 sm:-mr-16 lg:-mr-24 w-[44%] max-w-[360px]">
                    <PlaceholderImage
                      src={assets.polaroid1}
                      alt="Birthday Polaroid memory 1"
                      className="h-auto w-full select-none drop-shadow-[0_12px_24px_rgba(32,48,68,0.18)]"
                    />
                  </figure>
                  <figure className="z-20 mt-6 lg:mt-10 w-[46%] max-w-[380px]">
                    <PlaceholderImage
                      src={assets.polaroid2}
                      alt="Birthday Polaroid memory 2"
                      className="h-auto w-full select-none drop-shadow-[0_14px_28px_rgba(32,48,68,0.22)]"
                    />
                  </figure>
                  <figure className="z-10 -ml-10 sm:-ml-16 lg:-ml-24 -mt-4 w-[44%] max-w-[360px]">
                    <PlaceholderImage
                      src={assets.polaroid3}
                      alt="Birthday Polaroid memory 3"
                      className="h-auto w-full select-none drop-shadow-[0_12px_24px_rgba(32,48,68,0.18)]"
                    />
                  </figure>
                </div>
              </section>

              {/* 10. PERSONAL WISHES / LETTERS STACK */}
              <section
                aria-label="Birthday wishes from family"
                className="space-y-12 lg:space-y-20 bg-[#CEE1F5] px-5 sm:px-10 lg:px-16 pt-4 pb-16 lg:pb-24"
              >
                {wishes.map((wish) => {
                  const isPhotoLeft = wish.layout === 'photo-left';
                  return (
                    <div
                      key={wish.id}
                      className={`grid items-start gap-4 sm:gap-8 lg:gap-12 ${
                        isPhotoLeft
                          ? 'grid-cols-[0.88fr_1.12fr] lg:grid-cols-[0.8fr_1.2fr]'
                          : 'grid-cols-[1.12fr_0.88fr] lg:grid-cols-[1.2fr_0.8fr] items-center'
                      }`}
                    >
                      {isPhotoLeft ? (
                        <>
                          <figure className="-my-6 sm:-my-10 w-full max-w-[360px] justify-self-center">
                            <PlaceholderImage
                              src={wish.photoSrc}
                              alt={wish.photoAlt}
                              className="h-auto w-full select-none drop-shadow-[0_12px_24px_rgba(32,48,68,0.16)]"
                            />
                          </figure>
                          <p className="font-card-hand whitespace-pre-line text-[13.5px] sm:text-[16px] lg:text-[19px] leading-[1.48] lg:leading-[1.6] text-[#1E242B]">
                            {wish.message}
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="font-card-hand whitespace-pre-line text-[13.5px] sm:text-[16px] lg:text-[19px] leading-[1.48] lg:leading-[1.6] text-[#1E242B]">
                            {wish.message}
                          </p>
                          <figure className="-my-6 sm:-my-10 w-full max-w-[360px] justify-self-center">
                            <PlaceholderImage
                              src={wish.photoSrc}
                              alt={wish.photoAlt}
                              className="h-auto w-full select-none drop-shadow-[0_12px_24px_rgba(32,48,68,0.16)]"
                            />
                          </figure>
                        </>
                      )}
                    </div>
                  );
                })}
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </article>
    </>
  );
}
