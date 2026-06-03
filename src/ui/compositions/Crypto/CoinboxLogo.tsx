import clsx from "clsx";
import { TextStrong } from "primitives";
import "./coinbox-logo.css";

export type CoinboxLogoMarkProps = {
  size?: number;
  className?: string;
};

export function CoinboxLogoMark({ size = 32, className }: CoinboxLogoMarkProps) {
  return (
    <svg
      aria-hidden
      className={clsx("coinbox-logo-mark", className)}
      height={size}
      viewBox="0 0 32 32"
      width={size}
    >
      <defs>
        <linearGradient id="coinbox-logo-grad" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--sds-color-background-brand-default)" />
          <stop offset="100%" stopColor="var(--sds-color-green-600)" />
        </linearGradient>
      </defs>
      <rect fill="url(#coinbox-logo-grad)" height="32" rx="8" width="32" x="0" y="0" />
      <circle
        cx="16"
        cy="16"
        fill="none"
        r="7"
        stroke="var(--sds-color-text-brand-on-brand)"
        strokeWidth="1.75"
      />
      <path
        d="M18.6 13.2 c-0.6 -0.8 -1.6 -1.3 -2.7 -1.3 c-1.9 0 -3.4 1.4 -3.4 3.1 c0 1.4 1 2.4 2.6 2.8 l1.6 0.4 c1 0.2 1.4 0.6 1.4 1.2 c0 0.8 -0.8 1.3 -1.9 1.3 c-1.2 0 -2.1 -0.5 -2.6 -1.4"
        fill="none"
        stroke="var(--sds-color-text-brand-on-brand)"
        strokeLinecap="round"
        strokeWidth="1.6"
      />
      <line
        stroke="var(--sds-color-text-brand-on-brand)"
        strokeLinecap="round"
        strokeWidth="1.6"
        x1="16"
        x2="16"
        y1="10.4"
        y2="11.9"
      />
      <line
        stroke="var(--sds-color-text-brand-on-brand)"
        strokeLinecap="round"
        strokeWidth="1.6"
        x1="16"
        x2="16"
        y1="20.1"
        y2="21.6"
      />
    </svg>
  );
}

export type CoinboxLogoProps = {
  size?: number;
  className?: string;
};

export function CoinboxLogo({ size = 32, className }: CoinboxLogoProps) {
  return (
    <span className={clsx("coinbox-logo", className)}>
      <CoinboxLogoMark size={size} />
      <TextStrong>Coinbox</TextStrong>
    </span>
  );
}
