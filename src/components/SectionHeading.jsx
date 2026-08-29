export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <div className="mb-3 flex items-center gap-2.5">
          <span className="h-px w-8 bg-brand-500" aria-hidden="true" />
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
            {eyebrow}
          </p>
        </div>
      ) : null}
      <h2 className="text-3xl font-semibold tracking-tight text-navy-950 sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
