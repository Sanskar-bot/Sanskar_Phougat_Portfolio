import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/**
 * Section opener used on the home page: a hairline rule, a mono index ("§ 01"),
 * the section title, and an optional one-line standfirst. Sections share this
 * opener; their bodies are laid out differently on purpose.
 */
export function SectionHead({
  index,
  title,
  standfirst,
  id,
}: {
  index: string;
  title: ReactNode;
  standfirst?: ReactNode;
  id: string;
}) {
  return (
    <Reveal className="rule-top grid gap-4 pt-6 md:grid-cols-12 md:gap-8">
      <p className="label md:col-span-3" aria-hidden="true">
        § {index}
      </p>
      <div className="md:col-span-9">
        <h2 id={`${id}-title`} className="text-[28px] leading-[1.15] text-fg sm:text-[36px]">
          {title}
        </h2>
        {standfirst && <p className="mt-3 max-w-[60ch] text-[17px] leading-relaxed text-fg-2">{standfirst}</p>}
      </div>
    </Reveal>
  );
}
