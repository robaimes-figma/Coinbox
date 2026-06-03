import { useMemo, useState } from "react";
import { Asset, formatCompact, formatUSD } from "data";
import { AssetAvatar, Card, Sparkline } from "compositions";
import { IconChevronsUp } from "icons";
import { Flex, Grid } from "layout";
import { Input, TextHeading, TextSmall, TextSmallStrong } from "primitives";

type SortKey = "name" | "price" | "change24h" | "marketCap" | "volume24h";

export type CryptoMarketViewProps = {
  assets: Asset[];
  onSelect: (asset: Asset) => void;
};

export function CryptoMarketView({ assets, onSelect }: CryptoMarketViewProps) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("marketCap");
  const [dir, setDir] = useState<1 | -1>(-1);

  const rows = useMemo(() => {
    const filtered = assets.filter(
      (asset) =>
        asset.name.toLowerCase().includes(query.toLowerCase()) ||
        asset.symbol.toLowerCase().includes(query.toLowerCase()),
    );
    return filtered.sort((a, b) => {
      const av = a[sort] as number | string;
      const bv = b[sort] as number | string;
      if (typeof av === "string") {
        return av.localeCompare(bv as string) * dir;
      }
      return ((av as number) - (bv as number)) * dir;
    });
  }, [assets, query, sort, dir]);

  function sortHeader(label: string, key: SortKey) {
    return (
      <button
        className="crypto-dashboard__sort-button"
        onClick={() => {
          if (sort === key) {
            setDir((value) => (value === 1 ? -1 : 1));
          } else {
            setSort(key);
            setDir(key === "name" ? 1 : -1);
          }
        }}
        type="button"
      >
        {label}
        <IconChevronsUp size="14" />
      </button>
    );
  }

  return (
    <Card direction="vertical" padding="600" variant="stroke">
      <Flex alignPrimary="space-between" alignSecondary="center" gap="400">
        <TextHeading>Markets</TextHeading>
        <Input
          aria-label="Search assets"
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search assets"
          value={query}
        />
      </Flex>

      <Grid
        className="crypto-dashboard__table-header"
        columns="1.6fr 1fr 0.8fr 1fr 1fr 120px"
        gap="400"
      >
        <div>{sortHeader("Name", "name")}</div>
        <div>{sortHeader("Price", "price")}</div>
        <div>{sortHeader("24h", "change24h")}</div>
        <div>{sortHeader("Market cap", "marketCap")}</div>
        <div>{sortHeader("Volume", "volume24h")}</div>
        <TextSmall className="crypto-dashboard__muted">Last 24h</TextSmall>
      </Grid>

      {rows.map((asset) => {
        const positive = asset.change24h >= 0;
        return (
          <button
            key={asset.id}
            className="crypto-dashboard__row-button"
            onClick={() => onSelect(asset)}
            type="button"
          >
            <Grid columns="1.6fr 1fr 0.8fr 1fr 1fr 120px" gap="400">
              <Flex alignSecondary="center" gap="300">
                <AssetAvatar color={asset.color} size="small" symbol={asset.symbol} />
                <Flex alignPrimary="stretch" container direction="column" gap="100">
                  <TextSmallStrong lineHeight="single">{asset.name}</TextSmallStrong>
                  <TextSmall className="crypto-dashboard__muted" lineHeight="single">
                    {asset.symbol}
                  </TextSmall>
                </Flex>
              </Flex>
              <TextSmall lineHeight="single">{formatUSD(asset.price)}</TextSmall>
              <TextSmall
                className={positive ? "crypto-dashboard__positive" : "crypto-dashboard__negative"}
                lineHeight="single"
              >
                {positive ? "+" : ""}
                {asset.change24h.toFixed(2)}%
              </TextSmall>
              <TextSmall lineHeight="single">{formatCompact(asset.marketCap)}</TextSmall>
              <TextSmall lineHeight="single">{formatCompact(asset.volume24h)}</TextSmall>
              <Flex alignPrimary="end">
                <Sparkline
                  color={
                    positive
                      ? "var(--sds-color-green-600)"
                      : "var(--sds-color-red-500)"
                  }
                  data={asset.sparkline}
                />
              </Flex>
            </Grid>
          </button>
        );
      })}
    </Card>
  );
}
