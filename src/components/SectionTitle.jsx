export default function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="mb-8 space-y-2">
      {eyebrow ? <p className="text-xs uppercase tracking-[0.35em] text-orange-400">{eyebrow}</p> : null}
      <h2 className="text-2xl font-bold text-white md:text-3xl">{title}</h2>
      {description ? <p className="max-w-2xl text-sm text-zinc-300">{description}</p> : null}
    </div>
  );
}
