import clsx from "clsx";
import { TextSmallStrong } from "primitives";
import type { CSSProperties } from "react";
import "./asset-avatar.css";

export type AssetAvatarProps = {
  symbol: string;
  color: string;
  size?: "small" | "medium" | "large";
  className?: string;
};

/**
 * Colored circle with asset ticker initials.
 */
export function AssetAvatar({
  symbol,
  color,
  size = "medium",
  className,
}: AssetAvatarProps) {
  return (
    <span
      aria-hidden
      className={clsx("asset-avatar", `asset-avatar-size-${size}`, className)}
      style={{ "--asset-avatar-color": color } as CSSProperties}
    >
      <TextSmallStrong lineHeight="single">{symbol.slice(0, 2)}</TextSmallStrong>
    </span>
  );
}
