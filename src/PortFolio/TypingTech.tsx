import { useEffect, useState } from "react";
import { portfolioConfig } from "../config/portfolioConfig";

export default function TypingTech() {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = portfolioConfig.hero.techs[index];
    const speed = deleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.substring(0, text.length + 1));

        if (text === current) {
          setTimeout(() => setDeleting(true), 1200);
        }
      } else {
        setText(current.substring(0, text.length - 1));

        if (text === "") {
          setDeleting(false);
          setIndex((prev) => (prev + 1) % portfolioConfig.hero.techs.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, deleting, index]);

  return (
    <span className="font-semibold text-gray-900">
      [{text}
      <span className="ml-1 inline-block w-[2px] h-[1em] bg-gray-900 align-middle animate-pulse"></span>
      ]
    </span>
  );
}
