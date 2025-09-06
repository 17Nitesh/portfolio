"use client";

import { useState, useEffect } from 'react';

const words = ["Developer", "Engineer", "Innovator"];

export function TypingAnimation() {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const type = () => {
      const currentWord = words[wordIndex];
      
      if (isDeleting) {
        setText(current => currentWord.substring(0, current.length - 1));
      } else {
        setText(current => currentWord.substring(0, current.length + 1));
      }

      if (!isDeleting && text === currentWord) {
        setTimeout(() => setIsDeleting(true), 1200);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setWordIndex(prev => (prev + 1) % words.length);
      }
    };
    
    const typingSpeed = isDeleting ? 80 : 120;
    const timer = setTimeout(type, typingSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex]);

  return (
    <span className="relative">
      <span className="min-h-[1.2em] inline-block">{text}</span>
      <span className="absolute right-[-2px] bottom-0 top-0 inline-block w-0.5 h-full animate-pulse bg-primary"></span>
    </span>
  );
}
