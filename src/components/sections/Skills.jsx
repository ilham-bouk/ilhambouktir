import { skillGroups } from "../../data/skills.js";
import { techIcons } from "../../lib/icons.js";

export default function Skills() {
  return (
    <div className="mt-20">
      <h3 className="mb-8 text-center text-2xl font-bold">Skills &amp; tools</h3>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <li
            key={group.title}
            className="rounded-xl border border-border bg-bg p-5"
          >
            <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-link">
              {group.title}
            </h4>
            <ul className="space-y-3">
              {group.items.map(({ name, icon }) => {
                const Icon = techIcons[icon];
                return (
                  <li key={name} className="flex items-center gap-3 font-semibold">
                    {Icon && (
                      <Icon aria-hidden="true" size={22} className="shrink-0 text-link" />
                    )}
                    {name}
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}