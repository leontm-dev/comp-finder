import type { CSSProperties, SVGProps } from "react";

type CompFinderLoaderProps = SVGProps<SVGSVGElement> & {
  /** Dauer eines kompletten Durchlaufs in Sekunden (Standard: 2.6) */
  duration?: number;
};

const LOADER_CSS = `
  .cfl-root {
    overflow: visible;
  }

  .cfl-group {
    transform-box: view-box;
    transform-origin: 440px 363.7px;
    animation: cfl-pulse var(--cfl-duration, 2.6s) infinite;
  }

  .cfl-part {
    transform-box: view-box;
    transform-origin: 440px 363.7px;
    animation-duration: var(--cfl-duration, 2.6s);
    animation-iteration-count: infinite;
    will-change: transform, opacity;
  }

  .cfl-core { animation-name: cfl-core; }
  .cfl-tl   { animation-name: cfl-tl; }
  .cfl-tr   { animation-name: cfl-tr; }
  .cfl-br   { animation-name: cfl-br; }
  .cfl-bl   { animation-name: cfl-bl; }

  @keyframes cfl-core {
    0% {
      opacity: 0;
      transform: scale(0.25) rotate(-45deg);
      animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
    }
    11% {
      opacity: 1;
      transform: scale(1) rotate(0deg);
    }
    75% {
      opacity: 1;
      transform: scale(1) rotate(0deg);
      animation-timing-function: cubic-bezier(0.64, 0, 0.78, 0);
    }
    88% {
      opacity: 0;
      transform: scale(0.6) rotate(45deg);
    }
    100% {
      opacity: 0;
      transform: scale(0.25) rotate(-45deg);
    }
  }

  @keyframes cfl-tl {
    0%   { opacity: 0; transform: translate(-54px, -46px); }
    8%   { opacity: 0; transform: translate(-54px, -46px); animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1); }
    20%  { opacity: 1; transform: translate(0, 0); }
    75%  { opacity: 1; transform: translate(0, 0); animation-timing-function: cubic-bezier(0.64, 0, 0.78, 0); }
    88%  { opacity: 0; transform: translate(-22px, -18px); }
    100% { opacity: 0; transform: translate(-54px, -46px); }
  }

  @keyframes cfl-tr {
    0%   { opacity: 0; transform: translate(54px, -46px); }
    17%  { opacity: 0; transform: translate(54px, -46px); animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1); }
    29%  { opacity: 1; transform: translate(0, 0); }
    75%  { opacity: 1; transform: translate(0, 0); animation-timing-function: cubic-bezier(0.64, 0, 0.78, 0); }
    88%  { opacity: 0; transform: translate(22px, -18px); }
    100% { opacity: 0; transform: translate(54px, -46px); }
  }

  @keyframes cfl-br {
    0%   { opacity: 0; transform: translate(38px, 58px); }
    26%  { opacity: 0; transform: translate(38px, 58px); animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1); }
    38%  { opacity: 1; transform: translate(0, 0); }
    75%  { opacity: 1; transform: translate(0, 0); animation-timing-function: cubic-bezier(0.64, 0, 0.78, 0); }
    88%  { opacity: 0; transform: translate(16px, 24px); }
    100% { opacity: 0; transform: translate(38px, 58px); }
  }

  @keyframes cfl-bl {
    0%   { opacity: 0; transform: translate(-38px, 58px); }
    35%  { opacity: 0; transform: translate(-38px, 58px); animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1); }
    47%  { opacity: 1; transform: translate(0, 0); }
    75%  { opacity: 1; transform: translate(0, 0); animation-timing-function: cubic-bezier(0.64, 0, 0.78, 0); }
    88%  { opacity: 0; transform: translate(-16px, 24px); }
    100% { opacity: 0; transform: translate(-38px, 58px); }
  }

  @keyframes cfl-pulse {
    0%, 46% {
      transform: scale(1);
      animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
    }
    53% {
      transform: scale(1.045);
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    63%, 100% {
      transform: scale(1);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .cfl-group,
    .cfl-part {
      animation: none;
      opacity: 1;
      transform: none;
    }
  }
`;

export function CompFinderLoader({
  className,
  duration = 2.6,
  style,
  ...props
}: CompFinderLoaderProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 880 740"
      fill="currentColor"
      role="status"
      aria-label="Wird geladen …"
      className={className ? `cfl-root ${className}` : "cfl-root"}
      style={{ "--cfl-duration": `${duration}s`, ...style } as CSSProperties}
      {...props}
    >
      <style>{LOADER_CSS}</style>
      <g className="cfl-group">
        <path
          className="cfl-part cfl-core"
          d="M440,291.9 L368.2,363.7 L440,435.5 L511.8,363.7 Z"
        />
        <path
          className="cfl-part cfl-tl"
          d="M4.4,5.4 L194.2,340.7 L320.6,340.7 L247.3,211.7 L395.9,267.1 L417,245.6 L417,158.8 Z"
        />
        <path
          className="cfl-part cfl-tr"
          d="M463,158.8 L463,245.6 L484.1,267.1 L632.7,211.7 L559.4,340.7 L685.8,340.7 L875.6,5.4 Z"
        />
        <path
          className="cfl-part cfl-br"
          d="M558.8,386.7 L502.2,443 L463,512.7 L463,734.7 L659.9,386.7 Z"
        />
        <path
          className="cfl-part cfl-bl"
          d="M220.1,386.7 L417,734.7 L417,512.7 L377.8,443 L321.2,386.7 Z"
        />
      </g>
    </svg>
  );
}
