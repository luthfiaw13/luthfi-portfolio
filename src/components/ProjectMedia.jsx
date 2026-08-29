import DashboardPreview from "./DashboardPreview";

export default function ProjectMedia({
  project,
  className = "",
  eager = false,
}) {
  if (!project.cardImage) {
    return (
      <DashboardPreview
        type={project.previewType}
        compact={project.previewType === "kimia"}
      />
    );
  }

  const positionClass =
    project.cardImagePosition === "top" ? "object-top" : "object-center";

  return (
    <div
      className={`flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 ${className}`}
    >
      <img
        src={project.cardImage}
        alt={`${project.title} project preview`}
        className={`h-full w-full rounded-xl object-contain transition-transform duration-500 group-hover:scale-[1.03] ${positionClass}`}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </div>
  );
}
