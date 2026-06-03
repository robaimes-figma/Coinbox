import { Asset, formatUSD } from "data";
import { AssetAvatar, Card, Sparkline } from "compositions";
import {
  IconArrowDownRight,
  IconArrowUpRight,
} from "icons";
import { Flex, Grid } from "layout";
import { Tag, TextHeading, TextSmall, TextSmallStrong } from "primitives";

export type CryptoPortfolioViewProps = {
  assets: Asset[];
  onSelect: (asset: Asset) => void;
};

export function CryptoPortfolioView({
  assets,
  onSelect,
}: CryptoPortfolioViewProps) {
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

  return (
    <div className="crypto-dashboard__page">
      <Grid columns="repeat(auto-fit, minmax(18rem, 1fr))" gap="400">
        <Card direction="vertical" padding="600" variant="stroke">
          <TextSmall className="crypto-dashboard__muted">Total balance</TextSmall>
          <div className="crypto-dashboard__hero-value">{formatUSD(total)}</div>
          <Flex alignSecondary="center" gap="200">
            <Tag scheme={positive ? "positive" : "danger"} variant="secondary">
              {positive ? <IconArrowUpRight size="14" /> : <IconArrowDownRight size="14" />}
              {positive ? "+" : ""}
              {formatUSD(totalChange)} ({totalChangePct.toFixed(2)}%)
            </Tag>
            <TextSmall className="crypto-dashboard__muted">past 24h</TextSmall>
          </Flex>
        </Card>

        <Card direction="vertical" padding="600" variant="stroke">
          <TextSmall className="crypto-dashboard__muted">Allocation</TextSmall>
          <Flex direction="column" gap="200">
            {[...totals]
              .sort((a, b) => b.value - a.value)
              .slice(0, 4)
              .map(({ asset, value }) => {
                const pct = (value / total) * 100;
                return (
                  <div key={asset.id} className="crypto-dashboard__allocation-row">
                    <span
                      className="crypto-dashboard__allocation-dot"
                      style={{ backgroundColor: asset.color }}
                    />
                    <TextSmall lineHeight="single">{asset.symbol}</TextSmall>
                    <Flex alignPrimary="stretch" container type="auto">
                      <TextSmall className="crypto-dashboard__muted" lineHeight="single">
                        {pct.toFixed(1)}%
                      </TextSmall>
                    </Flex>
                  </div>
                );
              })}
          </Flex>
          <div className="crypto-dashboard__allocation-bar">
            {totals.map(({ asset, value }) => (
              <span
                key={asset.id}
                className="crypto-dashboard__allocation-segment"
                style={{
                  backgroundColor: asset.color,
                  width: `${(value / total) * 100}%`,
                }}
              />
            ))}
          </div>
        </Card>
      </Grid>

      <Card direction="vertical" padding="600" variant="stroke">
        <Flex alignPrimary="space-between" alignSecondary="center" gap="400">
          <TextHeading>Your assets</TextHeading>
          <TextSmall className="crypto-dashboard__muted">
            {assets.length} holdings
          </TextSmall>
        </Flex>
        {totals.map(({ asset, value }) => {
          const assetPositive = asset.change24h >= 0;
          return (
            <button
              key={asset.id}
              className="crypto-dashboard__row-button"
              onClick={() => onSelect(asset)}
              type="button"
            >
              <Flex alignSecondary="center" gap="400">
                <AssetAvatar color={asset.color} symbol={asset.symbol} />
                <Flex alignPrimary="stretch" container direction="column" gap="100">
                  <TextSmallStrong lineHeight="single">{asset.name}</TextSmallStrong>
                  <TextSmall className="crypto-dashboard__muted" lineHeight="single">
                    {asset.holdings} {asset.symbol}
                  </TextSmall>
                </Flex>
                <Sparkline
                  color={
                    assetPositive
                      ? "var(--sds-color-green-600)"
                      : "var(--sds-color-red-500)"
                  }
                  data={asset.sparkline}
                />
                <Flex alignPrimary="stretch" alignSecondary="end" direction="column" gap="100">
                  <TextSmallStrong lineHeight="single">{formatUSD(value)}</TextSmallStrong>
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
                </Flex>
              </Flex>
            </button>
          );
        })}
      </Card>
    </div>
  );
}
