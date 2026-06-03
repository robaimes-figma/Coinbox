import {
  Asset,
  Transaction,
  computePortfolioSeries,
  formatCompact,
  formatUSD,
  sampleSeries,
} from "data";
import {
  AssetAvatar,
  Card,
  CryptoAreaChart,
  Sparkline,
} from "compositions";
import {
  IconArrowDownRight,
  IconArrowUpRight,
  IconTrendingDown,
  IconTrendingUp,
} from "icons";
import { Flex, Grid } from "layout";
import {
  Button,
  Tag,
  Text,
  TextHeading,
  TextSmall,
  TextSmallStrong,
} from "primitives";

const NEWS = [
  {
    tag: "Markets",
    title: "Bitcoin reclaims $67k as ETF inflows accelerate",
    time: "2h ago",
  },
  {
    tag: "DeFi",
    title: "Ethereum L2 activity hits new weekly high",
    time: "5h ago",
  },
  {
    tag: "Policy",
    title: "Regulators outline stablecoin framework draft",
    time: "Yesterday",
  },
] as const;

export type CryptoDashboardViewProps = {
  assets: Asset[];
  transactions: Transaction[];
  onSelect: (asset: Asset) => void;
  onTrade: (asset: Asset) => void;
};

function MoverRow({
  asset,
  onSelect,
}: {
  asset: Asset;
  onSelect: (asset: Asset) => void;
}) {
  const positive = asset.change24h >= 0;
  return (
    <button
      className="crypto-dashboard__row-button"
      onClick={() => onSelect(asset)}
      type="button"
    >
      <Flex alignSecondary="center" gap="300">
        <AssetAvatar color={asset.color} size="small" symbol={asset.symbol} />
        <TextSmallStrong lineHeight="single">{asset.symbol}</TextSmallStrong>
        <Flex alignPrimary="stretch" container type="auto">
          <TextSmall className="crypto-dashboard__muted" lineHeight="single">
            {formatUSD(asset.price)}
          </TextSmall>
        </Flex>
        <TextSmall
          className={
            positive ? "crypto-dashboard__positive" : "crypto-dashboard__negative"
          }
          lineHeight="single"
        >
          {positive ? "+" : ""}
          {asset.change24h.toFixed(2)}%
        </TextSmall>
      </Flex>
    </button>
  );
}

function buildChartProps(assets: Asset[]) {
  const series = computePortfolioSeries(assets, 30);
  const sampled = sampleSeries(series, 7);
  const values = sampled.map((point) => point.v);
  const maxVal = Math.max(...values, 1);
  const yMax = Math.ceil(maxVal / 5000) * 5000;
  const yTickLabels = [4, 3, 2, 1, 0].map((i) =>
    formatCompact((yMax * i) / 4),
  );
  return {
    values,
    yMax,
    yTickLabels,
    xTickLabels: sampled.map((point) => point.d),
  };
}

export function CryptoDashboardView({
  assets,
  transactions,
  onSelect,
  onTrade,
}: CryptoDashboardViewProps) {
  const totals = assets.map((asset) => ({
    asset,
    value: asset.price * asset.holdings,
  }));
  const total = totals.reduce((sum, item) => sum + item.value, 0);
  const totalChange = totals.reduce(
    (sum, item) => sum + (item.value * item.asset.change24h) / 100,
    0,
  );
  const totalChangePct = (totalChange / total) * 100;
  const positive = totalChange >= 0;

  const gainers = [...assets]
    .sort((a, b) => b.change24h - a.change24h)
    .slice(0, 3);
  const losers = [...assets]
    .sort((a, b) => a.change24h - b.change24h)
    .slice(0, 3);
  const trending = [...assets]
    .sort((a, b) => b.volume24h - a.volume24h)
    .slice(0, 4);
  const recent = transactions.slice(0, 4);
  const chartProps = buildChartProps(assets);

  return (
    <div className="crypto-dashboard__page">
      <Grid columns="repeat(auto-fit, minmax(18rem, 1fr))" gap="400">
        <Card direction="vertical" padding="600" variant="stroke" style={{ alignSelf: "start" }}>
          <Flex alignPrimary="space-between" alignSecondary="start" gap="400">
            <div>
              <TextSmall className="crypto-dashboard__muted">Portfolio value</TextSmall>
              <div className="crypto-dashboard__hero-value">{formatUSD(total)}</div>
              <Flex alignSecondary="center" gap="200">
                <Tag scheme={positive ? "positive" : "danger"} variant="secondary">
                  {positive ? "+" : ""}
                  {formatUSD(totalChange)} ({totalChangePct.toFixed(2)}%)
                </Tag>
                <TextSmall className="crypto-dashboard__muted">past 24h</TextSmall>
              </Flex>
            </div>
            <Button onPress={() => onTrade(assets[0])}>Deposit</Button>
          </Flex>
          <CryptoAreaChart {...chartProps} width={480} height={160} />
        </Card>

        <Flex direction="column" gap="400">
          <Card direction="vertical" padding="600" variant="stroke">
            <Flex alignSecondary="center" gap="200">
              <IconTrendingUp className="crypto-dashboard__positive" size="16" />
              <TextSmall className="crypto-dashboard__muted">Top gainers</TextSmall>
            </Flex>
            <div>
              {gainers.map((asset) => (
                <MoverRow key={asset.id} asset={asset} onSelect={onSelect} />
              ))}
            </div>
          </Card>
          <Card direction="vertical" padding="600" variant="stroke">
            <Flex alignSecondary="center" gap="200">
              <IconTrendingDown className="crypto-dashboard__negative" size="16" />
              <TextSmall className="crypto-dashboard__muted">Top losers</TextSmall>
            </Flex>
            <div>
              {losers.map((asset) => (
                <MoverRow key={asset.id} asset={asset} onSelect={onSelect} />
              ))}
            </div>
          </Card>
        </Flex>
      </Grid>

      <Card direction="vertical" padding="600" variant="stroke">
        <Flex alignPrimary="space-between" alignSecondary="center" gap="400">
          <TextHeading>Trending markets</TextHeading>
          <TextSmall className="crypto-dashboard__muted">By 24h volume</TextSmall>
        </Flex>
        <Grid columns="repeat(auto-fit, minmax(12rem, 1fr))" gap="400">
          {trending.map((asset) => {
            const assetPositive = asset.change24h >= 0;
            return (
              <button
                key={asset.id}
                className="crypto-dashboard__market-card"
                onClick={() => onSelect(asset)}
                type="button"
              >
                <div className="crypto-dashboard__market-card-header">
                  <AssetAvatar color={asset.color} symbol={asset.symbol} />
                  <div>
                    <TextSmallStrong lineHeight="single">{asset.symbol}</TextSmallStrong>
                    <TextSmall className="crypto-dashboard__muted" lineHeight="single">
                      {asset.name}
                    </TextSmall>
                  </div>
                </div>
                <Sparkline
                  color={
                    assetPositive
                      ? "var(--sds-color-green-600)"
                      : "var(--sds-color-red-500)"
                  }
                  data={asset.sparkline}
                  height={40}
                  width={220}
                />
                <div className="crypto-dashboard__market-card-footer">
                  <TextSmallStrong lineHeight="single">
                    {formatUSD(asset.price)}
                  </TextSmallStrong>
                  <TextSmall
                    className={
                      assetPositive
                        ? "crypto-dashboard__positive"
                        : "crypto-dashboard__negative"
                    }
                    lineHeight="single"
                  >
                    {assetPositive ? "+" : ""}
                    {asset.change24h.toFixed(2)}%
                  </TextSmall>
                </div>
                <TextSmall className="crypto-dashboard__muted" lineHeight="single">
                  Vol ${formatCompact(asset.volume24h)}
                </TextSmall>
              </button>
            );
          })}
        </Grid>
      </Card>

      <Grid columns="repeat(auto-fit, minmax(18rem, 1fr))" gap="400">
        <Card direction="vertical" padding="600" variant="stroke">
          <TextHeading>Recent activity</TextHeading>
          {recent.map((transaction) => {
            const buy = transaction.type === "buy";
            return (
              <Flex
                key={transaction.id}
                alignSecondary="center"
                className="crypto-dashboard__table-row"
                gap="300"
              >
                <span
                  className={`crypto-dashboard__activity-icon ${
                    buy
                      ? "crypto-dashboard__activity-icon--buy"
                      : "crypto-dashboard__activity-icon--sell"
                  }`}
                >
                  {buy ? (
                    <IconArrowDownRight size="16" />
                  ) : (
                    <IconArrowUpRight size="16" />
                  )}
                </span>
                <Flex alignPrimary="stretch" container direction="column" gap="100">
                  <TextSmallStrong lineHeight="single">
                    {buy ? "Bought" : "Sold"} {transaction.symbol}
                  </TextSmallStrong>
                  <TextSmall className="crypto-dashboard__muted" lineHeight="single">
                    {transaction.date}
                  </TextSmall>
                </Flex>
                <Flex
                  alignPrimary="stretch"
                  alignSecondary="end"
                  direction="column"
                  gap="100"
                >
                  <TextSmallStrong lineHeight="single">
                    {formatUSD(transaction.total)}
                  </TextSmallStrong>
                  <TextSmall className="crypto-dashboard__muted" lineHeight="single">
                    {transaction.amount} {transaction.symbol}
                  </TextSmall>
                </Flex>
              </Flex>
            );
          })}
        </Card>

        <Card direction="vertical" padding="600" variant="stroke">
          <TextHeading>Market news</TextHeading>
          {NEWS.map((item) => (
            <Flex
              key={item.title}
              className="crypto-dashboard__table-row"
              direction="column"
              gap="100"
            >
              <Flex alignSecondary="center" gap="200">
                <Tag scheme="neutral" variant="secondary">
                  {item.tag}
                </Tag>
                <TextSmall className="crypto-dashboard__muted" lineHeight="single">
                  {item.time}
                </TextSmall>
              </Flex>
              <Text>{item.title}</Text>
            </Flex>
          ))}
        </Card>
      </Grid>
    </div>
  );
}
