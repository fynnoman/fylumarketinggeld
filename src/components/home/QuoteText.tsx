'use client';

import { useState } from 'react';

export default function QuoteText({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  const long = text.length > 320;
  return (
    <>
      <blockquote className={long && !open ? 'ap-quote__clamp' : undefined}>„{text}“</blockquote>
      {long && (
        <button type="button" className="ap-quote__more" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? 'Weniger anzeigen' : 'Weiterlesen'}
        </button>
      )}
    </>
  );
}
