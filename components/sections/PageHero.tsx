import Image from "next/image";

/**
 * Shared interior-page hero header. Dark, structural, sits below the fixed
 * 68px header (pt-32). Optional background floor photo with the same darkening
 * + grain treatment as the homepage Hero. Mirrors the homepage's eyebrow .tick
 * + .display-xl rhythm.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  photo,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  photo?: string;
}) {
  return (
    <section className="relative bg-void overflow-hidden">
      {photo ? (
        <>
          <Image
            src={photo}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-void via-void/90 to-void/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-void/90 via-void/40 to-transparent" />
        </>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-coal/70 to-void" />
      )}
      <div className="absolute inset-0 steel-grain" />

      <div className="relative wrap-wide pt-36 pb-16 md:pt-40 md:pb-20">
        <div className="max-w-3xl">
          <p className="eyebrow text-steel-300 tick mb-6">{eyebrow}</p>
          <h1 className="display-2xl text-white">{title}</h1>
          {lead ? (
            <p className="lead text-steel-200 mt-7 max-w-2xl">{lead}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
