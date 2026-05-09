import clsx from "clsx";
import { Flex } from "layout";
import { Card, type CardProps } from "./Cards";
import { Tag, TextHeading, TextSmall } from "primitives";
import { useId, useMemo } from "react";
import "./net-worth-chart-card.css";

const DEFAULT_X_LABELS = ["Jun", "Jul", "Sep", "Nov", "Jan", "Mar", "May"] as const;

const DEFAULT_Y_LABELS = ["380k", "285k", "190k", "95k", "0k"] as const;

/** Values in currency units matching `yMax` (default matches Figma trend ~140k → 240k). */
const DEFAULT_VALUES = [140_000, 152_000, 165_000, 178_000, 195_000, 218_000, 240_000] as const;

export type NetWorthChartLegendItem = {
  id: "net-worth" | "assets" | "liabilities";
  label: string;
};

export type NetWorthChartCardProps = Omit<CardProps, "children"> & {
  /** Card heading (default: Net Worth). */
  heading?: string;
    /** Pill label for the selected range (default: 12 mo). */
    rangeLabel?: string;
    /** Supporting line under the title. */
    subtitle?: string;
    /** Maximum value for the Y scale and tick labels. */
    yMax?: number;
    /** Y-axis tick labels from top to bottom. */
    yTickLabels?: readonly string[];
    /** X-axis labels, left to right. */
    xTickLabels?: readonly string[];
    /** One value per x tick; length must match `xTickLabels`. */
    values?: readonly number[];
    /** Legend rows (defaults to Net Worth, Assets, Liabilities). */
    legend?: readonly NetWorthChartLegendItem[];
  };

function buildLinePath(
  values: readonly number[],
  yMax: number,
  padL: number,
  padT: number,
  plotW: number,
  plotH: number,
): string {
  if (values.length < 2 || yMax <= 0) return "";
  const n = values.length;
  const xs = values.map((_, i) => padL + (plotW * i) / (n - 1));
  const ys = values.map(
    (v) => padT + plotH * (1 - Math.min(Math.max(v / yMax, 0), 1)),
  );
  let d = `M ${xs[0]} ${ys[0]}`;
  for (let i = 1; i < n; i++) {
    d += ` L ${xs[i]} ${ys[i]}`;
  }
  return d;
}

const DEFAULT_LEGEND: readonly NetWorthChartLegendItem[] = [
  { id: "net-worth", label: "Net Worth" },
  { id: "assets", label: "Assets" },
  { id: "liabilities", label: "Liabilities" },
];

/**
 * Dashboard-style card with title, range pill, subtitle, net-worth line chart, and series legend.
 */
export function NetWorthChartCard({
  heading = "Net Worth",
  rangeLabel = "12 mo",
  subtitle = "Trend across assets and liabilities",
  yMax = 380_000,
  yTickLabels = DEFAULT_Y_LABELS,
  xTickLabels = DEFAULT_X_LABELS,
  values = DEFAULT_VALUES,
  legend = DEFAULT_LEGEND,
  className,
  interactionProps,
  ...props
}: NetWorthChartCardProps) {
  const headingId = useId();
  const subtitleId = useId();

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

    const linePath =
      values.length === xTickLabels.length && values.length >= 2
        ? buildLinePath(values, yMax, padL, padT, plotW, plotH)
        : "";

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
    };
  }, [values, xTickLabels, yMax, yTickLabels]);

  return (
    <Card
      {...props}
      className={clsx("net-worth-chart-card", className)}
      variant="stroke"
      padding="600"
      direction="vertical"
      interactionProps={interactionProps}
    >
      <Flex alignPrimary="space-between" alignSecondary="center" gap="200">
        <TextHeading id={headingId}>{heading}</TextHeading>
        <Tag scheme="positive" variant="secondary">
          {rangeLabel}
        </Tag>
      </Flex>
      <TextSmall className="net-worth-chart-card__subtitle" id={subtitleId}>
        {subtitle}
      </TextSmall>
      <Flex direction="column" gap="300" alignPrimary="stretch">
        <svg
          aria-labelledby={`${headingId} ${subtitleId}`}
          className="net-worth-chart-card__chart"
          role="img"
          viewBox={`0 0 ${chart.W} ${chart.H}`}
          xmlns="http://www.w3.org/2000/svg"
        >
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
          {chart.linePath ? (
            <path
              d={chart.linePath}
              fill="none"
              stroke="var(--net-worth-chart-series-net-worth)"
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
          className="net-worth-chart-card__legend"
          alignPrimary="center"
          alignSecondary="center"
          direction="row"
          gap="400"
        >
          {legend.map((item) => (
            <span
              key={item.id}
              className="net-worth-chart-card__legend-item"
            >
              <span
                className={`net-worth-chart-card__legend-swatch net-worth-chart-card__legend-swatch--${item.id}`}
              />
              <span
                className={`net-worth-chart-card__legend-label net-worth-chart-card__legend-label--${item.id}`}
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
