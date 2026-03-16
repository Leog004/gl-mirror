import type { ButtonHTMLAttributes, ReactNode } from "react";

type ActionButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

export function ActionButton({ className, children, ...props }: ActionButtonProps) {
  return (
    <button
      className={`rounded-2xl px-5 py-3 text-sm font-semibold shadow-sm transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60 ${className ?? ""}`}
      {...props}
    >
      {children}
    </button>
  );
}