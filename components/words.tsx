import { Fragment } from "react";

// Splits a heading into words so they can fall in one after another (domino style).
// The animation itself lives in globals.css (.word); screen readers still get the plain text.
export function Words({ text, start = 0 }: { text: string; start?: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="word" style={{ "--i": start + i } as React.CSSProperties}>
            {w}
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </>
  );
}
