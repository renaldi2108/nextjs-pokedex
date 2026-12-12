import type { SVGProps } from "react";
import { ICON_PATHS } from "@/shared/constants/icons";

export type IconName = keyof typeof ICON_PATHS;

export function Icon({ name, size = 24, ...props }: { name: IconName; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...props}>
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}
