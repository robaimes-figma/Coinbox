import { useState } from "react";
import { Asset, formatUSD } from "data";
import { AssetAvatar } from "compositions";
import { IconShuffle } from "icons";
import { Flex } from "layout";
import {
  Button,
  ButtonDanger,
  ButtonGroup,
  Dialog,
  DialogBody,
  DialogClose,
  DialogModal,
  DialogTitle,
  Input,
  NavigationPill,
  TextSmall,
} from "primitives";

export type CryptoTradeModalProps = {
  asset: Asset;
  side: "buy" | "sell";
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (
    side: "buy" | "sell",
    amountCrypto: number,
    amountUSD: number,
  ) => void;
};

export function CryptoTradeModal({
  asset,
  side,
  isOpen,
  onClose,
  onConfirm,
}: CryptoTradeModalProps) {
  const [mode, setMode] = useState<"USD" | "CRYPTO">("USD");
  const [amount, setAmount] = useState("");
  const [activeSide, setActiveSide] = useState(side);

  const num = parseFloat(amount) || 0;
  const usd = mode === "USD" ? num : num * asset.price;
  const crypto = mode === "USD" ? num / asset.price : num;
  const fee = usd * 0.005;
  const total = activeSide === "buy" ? usd + fee : usd - fee;

  return (
    <DialogModal isDismissable isOpen={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Dialog>
        <Flex alignPrimary="space-between" alignSecondary="center" gap="300">
          <Flex alignSecondary="center" gap="200">
            <AssetAvatar
              color={asset.color}
              size="small"
              symbol={asset.symbol}
              style={{ gap: 0, marginInline: "9px" }}
            />
            <DialogTitle style={{ marginInline: "-32px" }}>{asset.name}</DialogTitle>
          </Flex>
          <DialogClose onPress={onClose} />
        </Flex>

        <DialogBody>
          <ButtonGroup align="justify">
            {(["buy", "sell"] as const).map((value) => (
              <NavigationPill
                key={value}
                isSelected={activeSide === value}
                onPress={() => setActiveSide(value)}
              >
                {value.charAt(0).toUpperCase() + value.slice(1)}
              </NavigationPill>
            ))}
          </ButtonGroup>

          <Flex alignPrimary="space-between" alignSecondary="center" gap="300">
            <TextSmall className="crypto-dashboard__muted">Amount</TextSmall>
            <button
              className="crypto-dashboard__sort-button"
              onClick={() => setMode(mode === "USD" ? "CRYPTO" : "USD")}
              type="button"
            >
              <IconShuffle size="14" />
              {mode}
            </button>
          </Flex>

          <div className="crypto-dashboard__amount-input-wrap">
            <Input
              aria-label="Trade amount"
              className="crypto-dashboard__amount-input"
              min={0}
              onChange={(event) => setAmount(event.target.value)}
              placeholder="0.00"
              step="any"
              type="number"
              value={amount}
            />
            <span className="crypto-dashboard__amount-suffix">
              {mode === "USD" ? "USD" : asset.symbol}
            </span>
          </div>
          <TextSmall className="crypto-dashboard__muted">
            ≈{" "}
            {mode === "USD"
              ? `${crypto.toFixed(6)} ${asset.symbol}`
              : formatUSD(usd)}
          </TextSmall>

          <div className="crypto-dashboard__trade-summary">
            <div className="crypto-dashboard__trade-row">
              <TextSmall className="crypto-dashboard__muted">Price</TextSmall>
              <TextSmall>{formatUSD(asset.price)}</TextSmall>
            </div>
            <div className="crypto-dashboard__trade-row">
              <TextSmall className="crypto-dashboard__muted">Estimated fee</TextSmall>
              <TextSmall>{formatUSD(fee)}</TextSmall>
            </div>
            <div className="crypto-dashboard__trade-row">
              <TextSmall className="crypto-dashboard__muted">Total</TextSmall>
              <TextSmall>{formatUSD(total)}</TextSmall>
            </div>
          </div>

          {activeSide === "buy" ? (
            <Button isDisabled={num <= 0} onPress={() => onConfirm(activeSide, crypto, usd)}>
              Confirm buy
            </Button>
          ) : (
            <ButtonDanger
              isDisabled={num <= 0}
              onPress={() => onConfirm(activeSide, crypto, usd)}
              variant="danger-primary"
            >
              Confirm sell
            </ButtonDanger>
          )}
        </DialogBody>
      </Dialog>
    </DialogModal>
  );
}
