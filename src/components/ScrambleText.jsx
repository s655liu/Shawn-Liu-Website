import { useState, useEffect } from 'react';

const CHARS = '!<>-_\\/[]{}—=+*^?#________';

export default function ScrambleText({ text, speed = 30, delay = 0, className = '' }) {
  const [displayText, setDisplayText] = useState(text);

  useEffect(() => {
    let intervalId = null;

    const timerId = setTimeout(() => {
      let iteration = 0;

      intervalId = setInterval(() => {
        setDisplayText(
          text
            .split('')
            .map((char, index) => (index < iteration ? char : CHARS[Math.floor(Math.random() * CHARS.length)]))
            .join('')
        );

        if (iteration >= text.length) {
          clearInterval(intervalId);
        }

        iteration += 1 / 3;
      }, speed);
    }, delay);

    return () => {
      clearTimeout(timerId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, speed, delay]);

  return <span className={className}>{displayText}</span>;
}
