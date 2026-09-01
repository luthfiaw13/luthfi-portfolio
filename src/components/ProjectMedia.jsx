import DashboardPreview from "./DashboardPreview";

export default function ProjectMedia({
  project,
  className = "",
  eager = false,
  fit = "cover",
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
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      <img
        src={project.cardImage}
        alt={`${project.title} project preview`}
        className={`h-full w-full ${fit === "contain" ? "object-contain" : "object-cover"} transition-transform duration-500 ease-out group-hover:scale-[1.05] ${positionClass}`}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
      {/* subtle top-to-bottom shade so the image blends cleanly into the card edge */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
    </div>
  );
}
