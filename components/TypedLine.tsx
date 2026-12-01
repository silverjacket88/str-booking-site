"use client";

import { useEffect, useRef, useState } from "react";

const cursorStyle = {
  height: "0.8em",
  transform: "translateY(0.1em)",
  verticalAlign: "baseline" as const,
};

export default function TypedLine({ lines }: { lines: string[] }) {
  const [lineIndex, setLineIndex] = useState(0);
  const [count, setCount] = useState(0);
  const runningRef = useRef(true);

  useEffect(() => {
    runningRef.current = true;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

    async function loop() {
      let i = 0;
      while (runningRef.current) {
        const line = lines[i % lines.length];
        setLineIndex(i % lines.length);

        for (let c = 1; c <= line.length && runningRef.current; c++) {
          setCount(c);
          await sleep(30);
        }
        await sleep(2200);
        for (let c = line.length; c >= 0 && runningRef.current; c--) {
          setCount(c);
          await sleep(16);
        }
        await sleep(300);
        i++;
      }
    }

    loop();
    return () => {
      runningRef.current = false;
    };
  }, [lines]);

  const text = lines[lineIndex] ?? "";

  return (
    <>
      {text.slice(0, count)}
      <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-current" style={cursorStyle} />
    </>
  );
}
