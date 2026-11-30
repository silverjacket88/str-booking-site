"use client";

import { useEffect, useState } from "react";

export default function TypedLine({ text }: { text: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(0);
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setCount(i);
      if (i >= text.length) clearInterval(id);
    }, 28);
    return () => clearInterval(id);
  }, [text]);

  return (
    <>
      {text.slice(0, count)}
      <span className="ml-0.5 inline-block h-[0.85em] w-[2px] translate-y-[0.12em] animate-pulse bg-current align-middle" />
    </>
  );
}
