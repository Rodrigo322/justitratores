import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const styles = {
  primary:
    "bg-[var(--accent)] text-[var(--ink)] hover:bg-[var(--accent-strong)] shadow-[0_12px_30px_-12px_rgba(245,169,0,0.8)]",
  secondary:
    "bg-white/10 text-white ring-1 ring-white/30 hover:bg-white/20",
  ghost: "bg-transparent text-white ring-1 ring-white/20 hover:bg-white/10",
};

export function Button({ href, children, variant = "primary", className, ...props }: ButtonProps) {
  const classNames = cn(
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ink)]",
    styles[variant],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classNames}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classNames} {...props}>
      {children}
    </button>
  );
}

