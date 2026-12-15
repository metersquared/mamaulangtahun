import { useState } from 'react';
import { RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { DigitalBirthdayCard } from './components/DigitalBirthdayCard';
import {
  DEFAULT_BIRTHDAY_MESSAGE,
  DEFAULT_RECIPIENT_NAME,
} from './constants/defaultCardData';

export default function App() {
  const [recipientName, setRecipientName] = useState(DEFAULT_RECIPIENT_NAME);
  const [birthdayMessage, setBirthdayMessage] = useState(DEFAULT_BIRTHDAY_MESSAGE);
  const [isOpen, setIsOpen] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const handleReset = () => {
    setRecipientName(DEFAULT_RECIPIENT_NAME);
    setBirthdayMessage(DEFAULT_BIRTHDAY_MESSAGE);
  };

  const handleReplay = () => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#EFEAE0] sm:py-8 sm:px-6 lg:py-10 lg:px-8">
      {/* Compact floating controls outside the card */}
      <div className="fixed right-3 top-3 z-40 flex items-center gap-2">
        {isOpen && (
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#D4CBB8] bg-[#FAF7F0]/95 px-3 text-sm font-medium text-[#35271D] shadow-sm backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B3423] whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Close Gift</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setIsEditorOpen((prev) => !prev)}
          aria-expanded={isEditorOpen}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#D4CBB8] bg-[#FAF7F0]/95 px-3 text-sm font-medium text-[#35271D] shadow-sm backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B3423] whitespace-nowrap shrink-0"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>Customize</span>
        </button>
      </div>

      {/* Live prop editor popover */}
      {isEditorOpen && (
        <aside
          aria-label="Customize card props"
          className="fixed right-3 top-16 z-40 w-[calc(100vw-1.5rem)] max-w-[340px] rounded-xl border border-[#D4CBB8] bg-[#FAF7F0] p-4 shadow-xl"
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-card-display text-lg text-[#35271D]">
              Customize Card Props
            </h2>
            <button
              type="button"
              onClick={() => setIsEditorOpen(false)}
              aria-label="Close customize panel"
              className="flex h-8 w-8 items-center justify-center rounded-md text-[#5C4938] hover:bg-[#ECE5D5]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-3">
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-[#5C4938]">
                Recipient Name
              </span>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="Mama"
                className="w-full rounded-lg border border-[#D4CBB8] bg-white px-3 py-2 text-sm text-[#2F231A] focus:border-[#4B3423] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-xs font-medium text-[#5C4938]">
                Birthday Message
              </span>
              <textarea
                rows={4}
                value={birthdayMessage}
                onChange={(e) => setBirthdayMessage(e.target.value)}
                className="w-full rounded-lg border border-[#D4CBB8] bg-white px-3 py-2 text-sm leading-snug text-[#2F231A] focus:border-[#4B3423] focus:outline-none"
              />
            </label>

            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={handleReset}
                className="rounded-lg px-3 py-2 text-xs font-medium text-[#5C4938] hover:bg-[#ECE5D5] whitespace-nowrap shrink-0"
              >
                Reset Default
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(true);
                  setIsEditorOpen(false);
                }}
                className="rounded-lg bg-[#4B3423] px-4 py-2 text-xs font-medium text-[#F6E9C9] hover:bg-[#3A2719] whitespace-nowrap shrink-0"
              >
                Preview Greeting
              </button>
            </div>
          </div>
        </aside>
      )}

      <main>
        <DigitalBirthdayCard
          recipientName={recipientName}
          birthdayMessage={birthdayMessage}
          isOpen={isOpen}
          onOpen={() => setIsOpen(true)}
        />
      </main>
    </div>
  );
}
