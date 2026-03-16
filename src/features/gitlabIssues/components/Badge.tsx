import type { ReactNode } from "react";
import { BADGE_STYLES } from "../constants/issues.constants";

type BadgeProps = {
  tone: string;
  children: ReactNode;
};

export function Badge({ tone, children }: BadgeProps) {
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${BADGE_STYLES[tone]}`}>
      {children}
    </span>
  );
}