export default function CertificationCard({ certification }) {
  return (
    <article
      className="
      group
      flex
      h-full
      flex-col
      overflow-hidden
      rounded-2xl
      border
      border-slate-200
      bg-white
      transition-all
      duration-300
      hover:-translate-y-1
      hover:border-brand-200
      hover:shadow-[0_20px_40px_-15px_rgba(15,23,42,0.18)]
      "
    >
      {/* IMAGE */}
      <div
        className="
        flex
        h-[240px]
        items-center
        justify-center
        border-b
        border-slate-100
        bg-slate-50
        p-6
        sm:h-[280px]
        "
      >
        <img
          src={certification.image}
          alt={certification.imageAlt}
          loading="lazy"
          decoding="async"
          className="
          max-h-full
          max-w-full
          object-contain
          transition-transform
          duration-500
          ease-out
          group-hover:scale-[1.03]
          "
        />
      </div>

      {/* CONTENT */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold uppercase tracking-[0.1em] text-brand-600">
          <span>{certification.provider}</span>
          <span className="text-slate-300" aria-hidden="true">
            •
          </span>
          <span className="font-medium normal-case tracking-normal text-slate-500">
            {certification.date}
          </span>
        </div>

        <h3
          className="
          mt-2
          line-clamp-2
          min-h-[3.5rem]
          text-xl
          font-bold
          text-slate-900
          "
        >
          {certification.title}
        </h3>

        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
          {certification.focus}
        </p>

        <div className="mt-auto pt-5">
          <span
            className="
            inline-flex
            w-fit
            rounded-full
            bg-brand-50
            px-3
            py-1
            text-xs
            font-semibold
            text-brand-700
            "
          >
            {certification.achievement}
          </span>
        </div>
      </div>
    </article>
  );
}
