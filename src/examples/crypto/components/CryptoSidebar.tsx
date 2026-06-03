import {
  IconBarChart2,
  IconBriefcase,
  IconGrid,
  IconLogOut,
  IconSettings,
  IconShuffle,
  IconUser,
} from "icons";
import { CoinboxLogo } from "compositions";
import {
  Navigation,
  NavigationButton,
  TextSmall,
  TextSmallStrong,
} from "primitives";
import type { ReactNode } from "react";

export type CryptoNav =
  | "dashboard"
  | "markets"
  | "portfolio"
  | "transactions"
  | "settings";

export type CryptoSidebarProps = {
  active: CryptoNav;
  onChange: (nav: CryptoNav) => void;
  user: { name: string; email: string };
  onSignOut: () => void;
};

const NAV_ITEMS: {
  id: CryptoNav;
  label: string;
  icon: ReactNode;
}[] = [
  { id: "dashboard", label: "Dashboard", icon: <IconGrid size="16" /> },
  { id: "markets", label: "Markets", icon: <IconBarChart2 size="16" /> },
  { id: "portfolio", label: "Portfolio", icon: <IconBriefcase size="16" /> },
  {
    id: "transactions",
    label: "Transactions",
    icon: <IconShuffle size="16" /> },
  { id: "settings", label: "Settings", icon: <IconSettings size="16" /> },
];

export function CryptoSidebar({
  active,
  onChange,
  user,
  onSignOut,
}: CryptoSidebarProps) {
  return (
    <aside className="crypto-dashboard__sidebar">
      <div className="crypto-dashboard__sidebar-header">
        <CoinboxLogo size={28} />
      </div>
      <Navigation
        className="crypto-dashboard__sidebar-nav"
        direction="column"
      >
        {NAV_ITEMS.map(({ id, label, icon }) => (
          <NavigationButton
            key={id}
            direction="row"
            icon={icon}
            isSelected={active === id}
            onPress={() => onChange(id)}
            size="small"
          >
            {label}
          </NavigationButton>
        ))}
      </Navigation>
      <div className="crypto-dashboard__sidebar-footer">
        <div className="crypto-dashboard__user">
          <IconUser size="32" />
          <div className="crypto-dashboard__user-meta">
            <TextSmallStrong lineHeight="single">{user.name}</TextSmallStrong>
          </div>
        </div>
        <NavigationButton
          direction="row"
          icon={<IconLogOut size="16" />}
          onPress={onSignOut}
          size="small"
        >
          Sign out
        </NavigationButton>
      </div>
    </aside>
  );
}
