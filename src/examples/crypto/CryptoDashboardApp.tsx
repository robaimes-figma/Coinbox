import { useState } from "react";
import {
  ASSETS,
  Asset,
  TRANSACTIONS,
  Transaction,
} from "data";
import { IconBell } from "icons";
import { Button, IconButton, Search, TextHeading } from "primitives";
import { CryptoAssetDetail } from "./components/CryptoAssetDetail";
import { CryptoDashboardView } from "./components/CryptoDashboardView";
import { CryptoLoginPage } from "./components/CryptoLoginPage";
import { CryptoMarketView } from "./components/CryptoMarketView";
import { CryptoPortfolioView } from "./components/CryptoPortfolioView";
import { CryptoSidebar, type CryptoNav } from "./components/CryptoSidebar";
import { CryptoReferralPromo } from "./components/CryptoReferralPromo";
import { CryptoTradeModal } from "./components/CryptoTradeModal";
import { CryptoTransactionHistory } from "./components/CryptoTransactionHistory";
import "./crypto-dashboard.css";

type User = { name: string; email: string };

export function CryptoDashboardApp() {
  const [user, setUser] = useState<User | null>(null);
  const [nav, setNav] = useState<CryptoNav>("dashboard");
  const [showReferral, setShowReferral] = useState(false);
  const [selected, setSelected] = useState<Asset | null>(null);
  const [trade, setTrade] = useState<{ asset: Asset; side: "buy" | "sell" } | null>(
    null,
  );
  const [transactions, setTransactions] = useState<Transaction[]>(TRANSACTIONS);

  if (!user) {
    return (
      <CryptoLoginPage
        onLogin={(u) => {
          setUser(u);
          setShowReferral(true);
        }}
      />
    );
  }

  function signOut() {
    setUser(null);
    setNav("dashboard");
    setSelected(null);
    setTrade(null);
  }

  function selectAsset(asset: Asset) {
    setSelected(asset);
    setNav("markets");
  }

  function handleConfirm(side: "buy" | "sell", crypto: number, usd: number) {
    if (!trade) return;
    const transaction: Transaction = {
      id: `t${Date.now()}`,
      type: side,
      symbol: trade.asset.symbol,
      amount: +crypto.toFixed(6),
      price: trade.asset.price,
      total: +usd.toFixed(2),
      date: new Date().toISOString().slice(0, 10),
      status: "completed",
    };
    setTransactions((current) => [transaction, ...current]);
    setTrade(null);
  }

  let title = "Dashboard";
  let body: React.ReactNode = null;

  if (selected && nav === "markets") {
    title = selected.name;
    body = (
      <CryptoAssetDetail
        asset={selected}
        onBack={() => setSelected(null)}
        onTrade={(side) => setTrade({ asset: selected, side })}
      />
    );
  } else if (nav === "dashboard") {
    body = (
      <CryptoDashboardView
        assets={ASSETS}
        onSelect={selectAsset}
        onTrade={(asset) => setTrade({ asset, side: "buy" })}
        transactions={transactions}
      />
    );
  } else if (nav === "markets") {
    title = "Markets";
    body = <CryptoMarketView assets={ASSETS} onSelect={selectAsset} />;
  } else if (nav === "portfolio") {
    title = "Portfolio";
    body = <CryptoPortfolioView assets={ASSETS} onSelect={selectAsset} />;
  } else if (nav === "transactions") {
    title = "Transactions";
    body = <CryptoTransactionHistory transactions={transactions} />;
  } else {
    title = "Settings";
    body = (
      <div className="crypto-dashboard__settings-placeholder">
        Settings coming soon.
      </div>
    );
  }

  return (
    <div className="crypto-dashboard">
      <CryptoSidebar
        active={nav}
        onChange={(next) => {
          setNav(next);
          setSelected(null);
        }}
        onSignOut={signOut}
        user={user}
      />
      <main className="crypto-dashboard__main">
        <header className="crypto-dashboard__header">
          <TextHeading className="crypto-dashboard__header-title">{title}</TextHeading>
          <Search
            aria-label="Search"
            className="crypto-dashboard__header-search"
            placeholder="Search"
          />
          <IconButton aria-label="Notifications" variant="subtle">
            <IconBell />
          </IconButton>
          <Button onPress={() => setTrade({ asset: ASSETS[0], side: "buy" })}>
            Buy crypto
          </Button>
        </header>
        <div className="crypto-dashboard__content">
          <div className="crypto-dashboard__content-inner">{body}</div>
        </div>
      </main>

      {trade ? (
        <CryptoTradeModal
          asset={trade.asset}
          isOpen
          onClose={() => setTrade(null)}
          onConfirm={handleConfirm}
          side={trade.side}
        />
      ) : null}

      <CryptoReferralPromo
        isOpen={showReferral}
        onClose={() => setShowReferral(false)}
      />
    </div>
  );
}
