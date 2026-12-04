import { Link } from "react-router";

const base =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-md font-bold tracking-wide transition duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 aria-disabled:pointer-events-none aria-disabled:opacity-70";

const sizes = {
  md: "px-5 py-2.5",
  sm: "px-4 py-2 text-sm",
};

const variants = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  secondary: "border border-border bg-surface text-text hover:border-brand hover:text-link",
  inverse: "bg-white text-brand hover:bg-white/90 focus-visible:outline-white",
};

export default function Button({
  to,
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (to)
    return (
      <Link to={to} className={cls} {...props}>
        {children}
      </Link>
    );

  if (href) {
    const external = props.target === "_blank";
    return (
      <a
        href={href}
        className={cls}
        rel={external ? "noopener noreferrer" : undefined}
        {...props}
      >
        {children}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }

  return (
    <button type="button" className={cls} {...props}>
      {children}
    </button>
  );
}