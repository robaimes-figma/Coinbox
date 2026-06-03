import { useMemo, useState } from "react";
import { Asset, formatCompact, formatUSD, sampleSeries } from "data";
import { AssetAvatar, Card, CryptoAreaChart } from "compositions";
import { IconArrowDownRight, IconArrowLeft, IconArrowUpRight } from "icons";
import { Flex, Grid } from "layout";
import {
  Button,
  ButtonGroup,
  NavigationPill,
  Tag,
  TextHeading,
  TextSmall,
} from "primitives";

type Range = "7D" | "30D" | "1Y";

export type CryptoAssetDetailProps = {
  asset: Asset;
  onBack: () => void;
  onTrade: (side: "buy" | "sell") => void;
};

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <Card direction="vertical" padding="600" variant="stroke">
      <TextSmall className="crypto-dashboard__muted">{label}</TextSmall>
      <div className="crypto-dashboard__stat-value">{value}</div>
    </Card>
  );
}

export function CryptoAssetDetail({
  asset,
  onBack,
  onTrade,
}: CryptoAssetDetailProps) {
  const [range, setRange] = useState<Range>("30D");
  const positive = asset.change24h >= 0;

  const chart = useMemo(() => {
    const days = range === "7D" ? 7 : range === "30D" ? 30 : 365;
    const history = asset.history.slice(-days);
    const sampled = sampleSeries(history, 7);
    const values = sampled.map((point) => point.p);
    const maxVal = Math.max(...values, 1);
    const yMax = Math.ceil(maxVal * 1.05);
    const yTickLabels = [4, 3, 2, 1, 0].map((i) =>
      formatCompact((yMax * i) / 4),
    );
    return {
      values,
      yMax,
      yTickLabels,
      xTickLabels: sampled.map((point) => point.d),
    };
  }, [asset, range]);

  return (
    <div className="crypto-dashboard__page">
      <button className="crypto-dashboard__back-button" onClick={onBack} type="button">
        <IconArrowLeft size="16" />
        Back
      </button>

      <Card direction="vertical" padding="600" variant="stroke">
        <Flex alignPrimary="space-between" alignSecondary="start" gap="400">
          <Flex alignSecondary="center" gap="400">
            <AssetAvatar color={asset.color} size="large" symbol={asset.symbol} />
            <div>
              <Flex alignSecondary="center" gap="200">
                <TextHeading>{asset.name}</TextHeading>
                <TextSmall className="crypto-dashboard__muted">{asset.symbol}</TextSmall>
              </Flex>
              <Flex alignSecondary="center" gap="300">
                <div className="crypto-dashboard__hero-value">
                  {formatUSD(asset.price)}
                </div>
                <Tag scheme={positive ? "positive" : "danger"} variant="secondary">
                  {positive ? <IconArrowUpRight size="14" /> : <IconArrowDownRight size="14" />}
                  {positive ? "+" : ""}
                  {asset.change24h.toFixed(2)}%
                </Tag>
              </Flex>
            </div>
          </Flex>
          <ButtonGroup align="end">
            <Button onPress={() => onTrade("buy")}>Buy</Button>
            <Button onPress={() => onTrade("sell")} variant="neutral">
              Sell
            </Button>
          </ButtonGroup>
        </Flex>

        <div className="crypto-dashboard__range-tabs">
          {(["7D", "30D", "1Y"] as Range[]).map((value) => (
            <NavigationPill
              key={value}
              isSelected={range === value}
              onPress={() => setRange(value)}
            >
              {value}
            </NavigationPill>
          ))}
        </div>

        <CryptoAreaChart
          {...chart}
          className="crypto-dashboard__asset-chart"
          height={280}
          strokeColor={asset.color}
        />
      </Card>

      <Grid columns="repeat(auto-fit, minmax(10rem, 1fr))" gap="400">
        <StatCard label="Market cap" value={`$${formatCompact(asset.marketCap)}`} />
        <StatCard label="24h volume" value={`$${formatCompact(asset.volume24h)}`} />
        <StatCard
          label="Circulating supply"
          value={`${formatCompact(asset.circulatingSupply)} ${asset.symbol}`}
        />
        <StatCard label="All-time high" value={formatUSD(asset.allTimeHigh)} />
      </Grid>

      <Card direction="vertical" padding="600" variant="stroke">
        <TextSmall className="crypto-dashboard__muted">Your position</TextSmall>
        <Flex alignSecondary="start" gap="300">
          <div className="crypto-dashboard__stat-value">
            {formatUSD(asset.price * asset.holdings)}
          </div>
          <TextSmall className="crypto-dashboard__muted">
            {asset.holdings} {asset.symbol}
          </TextSmall>
        </Flex>
      </Card>
    </div>
  );
}
