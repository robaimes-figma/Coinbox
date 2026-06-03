import clsx from "clsx";
import "./sparkline.css";

export type SparklineProps = {
  data: readonly number[];
  color?: string;
  width?: number;
  height?: number;
  className?: string;
};

/**
 * Compact inline line chart for price trends.
 */
export function Sparkline({
  data,
  color = "var(--sds-color-green-600)",
  width = 96,
  height = 32,
  className,
}: SparklineProps) {
  if (data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const step = width / (data.length - 1);
  const points = data
    .map((v, i) => `${i * step},${height - ((v - min) / range) * height}`)
    .join(" ");

  return (
    <svg
      aria-hidden
      className={clsx("sparkline", className)}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      width={width}
    >
      <polyline
        fill="none"
        points={points}
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
      />
    </svg>
  );
}
