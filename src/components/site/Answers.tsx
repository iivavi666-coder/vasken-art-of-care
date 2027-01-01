import type { ReactNode } from "react";

/** Common questions and their answers, shared by the service pages and the salon page. */
export function Answers({
  id,
  title,
  items,
  children,
}: {
  id: string;
  title: string;
  items: readonly { question: string; answer: string }[];
  children?: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="fresh-surface">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-6 py-24 md:grid-cols-2 md:px-10">
        <div>
          <p className="eyebrow tick-label text-primary">Before you book</p>
          <h2 id={id} className="display-md mt-6 text-primary">
            {title}
          </h2>
          {children}
        </div>
        <dl className="border-t border-primary/20">
          {items.map((item) => (
            <div key={item.question} className="border-b border-primary/20 py-8">
              <dt className="font-serif text-2xl">{item.question}</dt>
              <dd className="prose-luxe mt-4">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
