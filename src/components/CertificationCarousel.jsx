import InfiniteCarousel from "./InfiniteCarousel";
import CertificationCard from "./CertificationCard";

export default function CertificationCarousel({ certifications }) {
  return (
    <InfiniteCarousel
      prevLabel="Previous certification"
      nextLabel="Next certification"
      fadeClassName="from-slate-50"
    >
      {certifications.map((item) => (
        <div
          key={item.id ?? item.title}
          className="flex-[0_0_100%] shrink-0 px-4 py-3 md:flex-[0_0_50%]"
        >
          <CertificationCard certification={item} />
        </div>
      ))}
    </InfiniteCarousel>
  );
}
