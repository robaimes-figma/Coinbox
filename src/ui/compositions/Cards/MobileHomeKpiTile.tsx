import clsx from "clsx";
import { IconTrendingDown, IconTrendingUp } from "icons";
import { Flex } from "layout";
import type { ComponentPropsWithoutRef } from "react";
import { Card, type CardProps } from "./Cards";
import { TextHeading, TextSmall, TextSmallStrong } from "primitives";

import "./kpi-stat-card.css";

export type KpiStatCardProps = Omit<CardProps, "children" | "asset"> & {
  /** Metric name (e.g. Total Assets). */
  label: string;
  /** Pre-formatted primary value (e.g. $384,600). */
  value: string;
  /** Percent change; sign controls trend color and icon. */
  trendPercent: number;
};

function formatTrendLabel(trendPercent: number): string {
  if (trendPercent > 0) return `+${trendPercent}%`;
  if (trendPercent < 0) return `${trendPercent}%`;
  return `${trendPercent}%`;
}

/**
 * Compact KPI tile: label, value, and trend with directional icon.
 */
export function KpiStatCard({
  label,
  value,
  trendPercent,
  className,
  direction = "vertical",
  padding = "600",
  variant = "stroke",
  ...props
}: KpiStatCardProps) {
  const tone =
    trendPercent > 0 ? "positive" : trendPercent < 0 ? "negative" : "neutral";
  const TrendIcon =
    trendPercent < 0 ? IconTrendingDown : IconTrendingUp;

  return (
    <Card
      {...props}
      className={clsx("kpi-stat-card", className)}
      direction={direction}
      padding={padding}
      variant={variant}
    >
      <Flex alignPrimary="stretch" direction="column" gap="100">
        <TextSmall className="kpi-stat-card__label" lineHeight="single">
          {label}
        </TextSmall>
        <TextHeading>{value}</TextHeading>
        <span
          className={clsx(
            "kpi-stat-card__trend",
            tone === "positive" && "kpi-stat-card__trend--positive",
            tone === "negative" && "kpi-stat-card__trend--negative",
            tone === "neutral" && "kpi-stat-card__trend--neutral",
          )}
        >
          <span aria-hidden>
            <TrendIcon size="14" />
          </span>
          <TextSmallStrong lineHeight="single">
            {formatTrendLabel(trendPercent)}
          </TextSmallStrong>
        </span>
      </Flex>
    </Card>
  );
}

export type MobileHomeKpiTileItem = Pick<
  KpiStatCardProps,
  "label" | "value" | "trendPercent"
>;

export type MobileHomeKpiTileProps = Omit<
  ComponentPropsWithoutRef<typeof Flex>,
  "children"
> & {
  items?: readonly MobileHomeKpiTileItem[];
};

const DEFAULT_KPI_ITEMS: readonly MobileHomeKpiTileItem[] = [
  { label: "Total Assets", value: "$384,600", trendPercent: 4.2 },
  { label: "Liabilities", value: "$218,400", trendPercent: -1.8 },
  { label: "Net Worth", value: "$166,200", trendPercent: 6.1 },
];

/**
 * Mobile home row of three KPI stat cards (assets, liabilities, net worth).
 */
export function MobileHomeKpiTile({
  items = DEFAULT_KPI_ITEMS,
  className,
  ...props
}: MobileHomeKpiTileProps) {
  return (
    <Flex
      {...props}
      alignPrimary="stretch"
      alignSecondary="stretch"
      className={clsx("mobile-home-kpi-tile", className)}
      container
      direction="row"
      gap="200"
      type="auto"
    >
      {items.map((item, index) => (
        <KpiStatCard key={`${item.label}-${index}`} {...item} />
      ))}
    </Flex>
  );
}
