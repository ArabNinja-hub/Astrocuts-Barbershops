import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { SparkleIcon } from "./Icons";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  /** Gold shimmer accent rendered on its own line. */
  accent?: string;
  description?: ReactNode;
  align?: "left" | "center";
  children?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
  children,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <Reveal className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <div
        className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}
      >
        <SparkleIcon className="h-3.5 w-3.5 text-gold" />
        <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-gold">
          {eyebrow}
        </p>
      </div>
      <h2 className="mt-6 font-display text-4xl leading-[1.02] font-extrabold uppercase sm:text-5xl lg:text-6xl">
        {title}
        {accent ? (
          <>
            {" "}
            <span className="text-shimmer">{accent}</span>
          </>
        ) : null}
      </h2>
      {description ? (
        <p
          className={`mt-6 text-base leading-relaxed text-mist sm:text-lg ${
            centered ? "mx-auto max-w-2xl" : "max-w-2xl"
          }`}
        >
          {description}
        </p>
      ) : null}
      {children ? <div className="mt-8">{children}</div> : null}
    </Reveal>
  );
}
