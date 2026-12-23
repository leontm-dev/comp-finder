import type { SVGProps } from "react";

export function CompFinderLogo({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 880 740"
      fill="currentColor"
      role="img"
      aria-label="Comp Finder Logo"
      className={className}
      {...props}
    >
      <path d="M4.4,5.4 L194.2,340.7 L320.6,340.7 L247.3,211.7 L395.9,267.1 L417,245.6 L417,158.8 Z" />
      <path d="M463,158.8 L463,245.6 L484.1,267.1 L632.7,211.7 L559.4,340.7 L685.8,340.7 L875.6,5.4 Z" />
      <path d="M220.1,386.7 L417,734.7 L417,512.7 L377.8,443 L321.2,386.7 Z" />
      <path d="M558.8,386.7 L502.2,443 L463,512.7 L463,734.7 L659.9,386.7 Z" />
      <path d="M440,291.9 L368.2,363.7 L440,435.5 L511.8,363.7 Z" />
    </svg>
  );
}
