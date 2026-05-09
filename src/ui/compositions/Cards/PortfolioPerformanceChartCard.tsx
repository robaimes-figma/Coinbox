import clsx from "clsx";
import { Flex } from "layout";
import { Card, type CardProps } from "./Cards";
import { Tag, TextHeading, TextSmall } from "primitives";
import { useId, useMemo } from "react";
import "./portfolio-performance-chart-card.css";

const DEFAULT_X_LABELS = ["Jun", "Jul", "Sep", "Nov", "Jan", "Mar", "May"] as const;

const DEFAULT_Y_LABELS = ["180k", "135k", "90k", "45k", "0k"] as const;

/** Default series roughly matches Figma Roth area (rising on a 180k scale). */
const DEFAULT_VALUES = [52_000, 61_000, 68_000, 74_000, 82_000, 91_000, 102_000] as const;

export type PortfolioPerformanceChartLegendId =
  | "tax-deferred"
  | "ira"
  | "roth";

export type PortfolioPerformanceChartLegendItem = {
  id: PortfolioPerformanceChartLegendId;
  label: string;
};

export type PortfolioPerformanceChartCardProps = Omit<CardProps, "children"> & {
  heading?: string;
  /** Pill text (default: +11.4%). */
  performanceLabel?: string;
  subtitle?: string;
  yMax?: number;
  yTickLabels?: readonly string[];
  xTickLabels?: readonly string[];
  /** One value per `xTickLabels` entry. */
  values?: readonly number[];
  legend?: readonly PortfolioPerformanceChartLegendItem[];
  /**
   * Which series color styles the area + stroke (matches a `legend` item `id`).
   * Default `roth` matches the Figma reference.
   */
  activeSeries?: PortfolioPerformanceChartLegendId;
};

function buildSeriesGeometry(
  values: readonly number[],
  yMax: number,
  padL: number,
  padT: number,
  plotW: number,
  plotH: number,
): { linePath: string; areaPath: string; bottomY: number } {
  if (values.length < 2 || yMax <= 0) {
    return { linePath: "", areaPath: "", bottomY: padT + plotH };
  }
  const n = values.length;
  const xs = values.map((_, i) => padL + (plotW * i) / (n - 1));
  const ys = values.map(
    (v) => padT + plotH * (1 - Math.min(Math.max(v / yMax, 0), 1)),
  );
  const bottomY = padT + plotH;
  let line = `M ${xs[0]} ${ys[0]}`;
  for (let i = 1; i < n; i++) {
    line += ` L ${xs[i]} ${ys[i]}`;
  }
  let area = `${line} L ${xs[n - 1]} ${bottomY} L ${xs[0]} ${bottomY} Z`;
  return { linePath: line, areaPath: area, bottomY };
}

const DEFAULT_LEGEND: readonly PortfolioPerformanceChartLegendItem[] = [
  { id: "tax-deferred", label: "401(k)" },
  { id: "ira", label: "IRA" },
  { id: "roth", label: "Roth" },
];

const SERIES_VAR: Record<
  PortfolioPerformanceChartLegendId,
  string
> = {
  "tax-deferred":
    "var(--portfolio-performance-chart-series-tax-deferred)",
  ira: "var(--portfolio-performance-chart-series-ira)",
  roth: "var(--portfolio-performance-chart-series-roth)",
};

/**
 * Dashboard card with performance pill, subtitle, stacked-style area chart, and retirement account legend.
 */
export function PortfolioPerformanceChartCard({
  heading = "Portfolio Performance",
  performanceLabel = "+11.4%",
  subtitle = "401(k), IRA, and Roth over 12 months",
  yMax = 180_000,
  yTickLabels = DEFAULT_Y_LABELS,
  xTickLabels = DEFAULT_X_LABELS,
  values = DEFAULT_VALUES,
  legend = DEFAULT_LEGEND,
  activeSeries = "roth",
  className,
  interactionProps,
  ...props
}: PortfolioPerformanceChartCardProps) {
  const headingId = useId();
  const subtitleId = useId();
  const gradientId = useId().replace(/:/g, "_");

  const strokeColor = SERIES_VAR[activeSeries];

  const chart = useMemo(() => {
    const W = 320;
    const H = 200;
    const padL = 44;
    const padR = 4;
    const padT = 6;
    const padB = 26;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const gridCount = yTickLabels.length;
    const xCount = xTickLabels.length;

    const horizontalLines = Array.from({ length: gridCount }, (_, i) => {
      const y = padT + (plotH * i) / Math.max(gridCount - 1, 1);
      return { y, key: `h-${i}` };
    });

    const xPositions = Array.from({ length: xCount }, (_, i) => {
      return padL + (plotW * i) / Math.max(xCount - 1, 1);
    });

    const ok =
      values.length === xTickLabels.length && values.length >= 2;
    const { linePath, areaPath } = ok
      ? buildSeriesGeometry(values, yMax, padL, padT, plotW, plotH)
      : { linePath: "", areaPath: "" };

    return {
      W,
      H,
      padL,
      padR,
      padT,
      padB,
      plotH,
      horizontalLines,
      xPositions,
      linePath,
      areaPath,
    };
  }, [values, xTickLabels, yMax, yTickLabels]);

  return (
    <Card
      {...props}
      className={clsx("portfolio-performance-chart-card", className)}
      variant="stroke"
      padding="600"
      direction="vertical"
      interactionProps={interactionProps}
    >
      <Flex alignPrimary="space-between" alignSecondary="center" gap="200">
        <TextHeading id={headingId}>{heading}</TextHeading>
        <Tag scheme="positive" variant="secondary">
          {performanceLabel}
        </Tag>
      </Flex>
      <TextSmall
        className="portfolio-performance-chart-card__subtitle"
        id={subtitleId}
      >
        {subtitle}
      </TextSmall>
      <Flex direction="column" gap="300" alignPrimary="stretch">
        <svg
          aria-labelledby={`${headingId} ${subtitleId}`}
          className="portfolio-performance-chart-card__chart"
          role="img"
          viewBox={`0 0 ${chart.W} ${chart.H}`}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id={gradientId}
              x1="0%"
              x2="0%"
              y1="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor={strokeColor} stopOpacity={0.35} />
              <stop offset="100%" stopColor={strokeColor} stopOpacity={0} />
            </linearGradient>
          </defs>
          {chart.horizontalLines.map(({ y, key }) => (
            <line
              key={key}
              stroke="var(--sds-color-border-default-default)"
              strokeDasharray="3 6"
              strokeWidth={1}
              x1={chart.padL}
              x2={chart.W - chart.padR}
              y1={y}
              y2={y}
            />
          ))}
          {chart.areaPath ? (
            <path d={chart.areaPath} fill={`url(#${gradientId})`} />
          ) : null}
          {chart.linePath ? (
            <path
              d={chart.linePath}
              fill="none"
              stroke={strokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.25}
            />
          ) : null}
          {yTickLabels.map((label, i) => {
            const y =
              chart.padT +
              (chart.plotH * i) / Math.max(yTickLabels.length - 1, 1);
            return (
              <text
                key={`y-${label}`}
                dominantBaseline="middle"
                fill="var(--sds-color-text-default-tertiary)"
                fontFamily="system-ui, sans-serif"
                fontSize={11}
                textAnchor="end"
                x={chart.padL - 6}
                y={y}
              >
                {label}
              </text>
            );
          })}
          {xTickLabels.map((label, i) => (
            <text
              key={`x-${label}`}
              dominantBaseline="hanging"
              fill="var(--sds-color-text-default-tertiary)"
              fontFamily="system-ui, sans-serif"
              fontSize={11}
              textAnchor="middle"
              x={chart.xPositions[i]}
              y={chart.padT + chart.plotH + 8}
            >
              {label}
            </text>
          ))}
        </svg>
        <Flex
          className="portfolio-performance-chart-card__legend"
          alignPrimary="center"
          alignSecondary="center"
          direction="row"
          gap="400"
        >
          {legend.map((item) => (
            <span
              key={item.id}
              className="portfolio-performance-chart-card__legend-item"
            >
              <span
                className={`portfolio-performance-chart-card__legend-swatch portfolio-performance-chart-card__legend-swatch--${item.id}`}
              />
              <span
                className={`portfolio-performance-chart-card__legend-label portfolio-performance-chart-card__legend-label--${item.id}`}
              >
                {item.label}
              </span>
            </span>
          ))}
        </Flex>
      </Flex>
    </Card>
  );
}
