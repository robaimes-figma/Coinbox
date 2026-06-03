import { Transaction, formatUSD } from "data";
import { Card } from "compositions";
import { IconArrowDownLeft, IconArrowUpRight } from "icons";
import { Flex, Grid } from "layout";
import { Tag, TextHeading, TextSmall, TextSmallStrong } from "primitives";

export type CryptoTransactionHistoryProps = {
  transactions: Transaction[];
};

function statusScheme(status: Transaction["status"]) {
  if (status === "completed") return "positive" as const;
  if (status === "pending") return "warning" as const;
  return "danger" as const;
}

export function CryptoTransactionHistory({
  transactions,
}: CryptoTransactionHistoryProps) {
  return (
    <Card direction="vertical" padding="600" variant="stroke">
      <TextHeading>Transaction history</TextHeading>

      <Grid
        className="crypto-dashboard__table-header"
        columns="40px 1.4fr 1fr 1fr 1fr 120px"
        gap="400"
      >
        <div />
        <TextSmall>Asset</TextSmall>
        <TextSmall>Amount</TextSmall>
        <TextSmall>Price</TextSmall>
        <TextSmall>Total</TextSmall>
        <TextSmall>Status</TextSmall>
      </Grid>

      {transactions.map((transaction) => {
        const buy = transaction.type === "buy";
        return (
          <Grid
            key={transaction.id}
            className="crypto-dashboard__table-row"
            columns="40px 1.4fr 1fr 1fr 1fr 120px"
            gap="400"
          >
            <span
              className={`crypto-dashboard__activity-icon ${
                buy
                  ? "crypto-dashboard__activity-icon--buy"
                  : "crypto-dashboard__activity-icon--sell"
              }`}
            >
              {buy ? <IconArrowDownLeft size="16" /> : <IconArrowUpRight size="16" />}
            </span>
            <Flex direction="column" gap="100">
              <TextSmallStrong lineHeight="single">
                {buy ? "Bought" : "Sold"} {transaction.symbol}
              </TextSmallStrong>
              <TextSmall className="crypto-dashboard__muted" lineHeight="single">
                {transaction.date}
              </TextSmall>
            </Flex>
            <TextSmall lineHeight="single">
              {transaction.amount} {transaction.symbol}
            </TextSmall>
            <TextSmall lineHeight="single">{formatUSD(transaction.price)}</TextSmall>
            <TextSmall lineHeight="single">{formatUSD(transaction.total)}</TextSmall>
            <Flex alignPrimary="end">
              <Tag scheme={statusScheme(transaction.status)} variant="secondary">
                {transaction.status}
              </Tag>
            </Flex>
          </Grid>
        );
      })}
    </Card>
  );
}
