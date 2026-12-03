export default function TechList({ tech, className = "" }) {
  return (
    <ul aria-label="Technologies used" className={`flex flex-wrap gap-2 ${className}`}>
      {tech.map((name) => (
        <li
          key={name}
          className="rounded-full border border-border bg-surface-2 px-3 py-0.5 text-sm font-semibold text-muted"
        >
          {name}
        </li>
      ))}
    </ul>
  );
}