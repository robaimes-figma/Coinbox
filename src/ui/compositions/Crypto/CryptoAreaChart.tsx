import clsx from "clsx";
import { useId, useMemo } from "react";
import "./crypto-area-chart.css";

export type CryptoAreaChartProps = {
  values: readonly number[];
  xTickLabels?: readonly string[];
  yTickLabels?: readonly string[];
  yMax?: number;
  strokeColor?: string;
  className?: string;
  width?: number;
  height?: number;
};

function buildSeriesGeometry(
  values: readonly number[],
  yMax: number,
  padL: number,
  padT: number,
  plotW: number,
  plotH: number,
) {
  if (values.length < 2 || yMax <= 0) {
    return { linePath: "", areaPath: "" };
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
  const area = `${line} L ${xs[n - 1]} ${bottomY} L ${xs[0]} ${bottomY} Z`;
  return { linePath: line, areaPath: area };
}

/**
 * Area chart for crypto portfolio and asset price history.
 */
export function CryptoAreaChart({
  values,
  xTickLabels = [],
  yTickLabels = [],
  yMax = 1,
  strokeColor = "var(--sds-color-green-600)",
  className,
  width = 640,
  height = 200,
}: CryptoAreaChartProps) {
  const gradientId = useId().replace(/:/g, "_");

  const chart = useMemo(() => {
    const W = width;
    const H = height;
    const padL = 44;
    const padR = 4;
    const padT = 6;
    const padB = 26;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const gridCount = yTickLabels.length;
    const xCount = xTickLabels.length;
    const horizontalLines = Array.from({ length: gridCount }, (_, i) => ({
      y: padT + (plotH * i) / Math.max(gridCount - 1, 1),
      key: `h-${i}`,
    }));
    const xPositions = Array.from({ length: xCount }, (_, i) =>
      padL + (plotW * i) / Math.max(xCount - 1, 1),
    );
    const ok = values.length >= 2;
    const { linePath, areaPath } = ok
      ? buildSeriesGeometry(values, yMax, padL, padT, plotW, plotH)
      : { linePath: "", areaPath: "" };

    return { W, H, padL, padR, padT, plotH, horizontalLines, xPositions, linePath, areaPath };
  }, [values, xTickLabels, yMax, yTickLabels, width, height]);

  return (
    <svg
      aria-hidden
      className={clsx("crypto-area-chart", className)}
      viewBox={`0 0 ${chart.W} ${chart.H}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" x2="0%" y1="0%" y2="100%">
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
      {chart.areaPath ? <path d={chart.areaPath} fill={`url(#${gradientId})`} /> : null}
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
          chart.padT + (chart.plotH * i) / Math.max(yTickLabels.length - 1, 1);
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
  );
}
