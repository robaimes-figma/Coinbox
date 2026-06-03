import { useState } from "react";
import { CoinboxLogo, Card } from "compositions";
import { Flex } from "layout";
import {
  Button,
  InputField,
  Link,
  TextHeading,
  TextSmall,
} from "primitives";

export type CryptoLoginPageProps = {
  onLogin: (user: { name: string; email: string }) => void;
};

function GoogleIcon() {
  return (
    <svg aria-hidden height="18" viewBox="0 0 48 48" width="18">
      <path
        d="M43.6 20.5H42V20H24v8h11.3C33.7 32.4 29.2 35.5 24 35.5c-6.4 0-11.5-5.2-11.5-11.5S17.6 12.5 24 12.5c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.6 6.3 29 4.5 24 4.5 13.2 4.5 4.5 13.2 4.5 24S13.2 43.5 24 43.5c10.8 0 19.5-8.7 19.5-19.5 0-1.2-.1-2.3-.4-3.5z"
        fill="#FFC107"
      />
      <path
        d="M6.3 14.7l6.6 4.8C14.7 16 19 12.5 24 12.5c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.6 6.3 29 4.5 24 4.5 16.3 4.5 9.7 8.9 6.3 14.7z"
        fill="#FF3D00"
      />
      <path
        d="M24 43.5c5 0 9.5-1.9 12.9-5l-6-5c-1.9 1.4-4.3 2.3-6.9 2.3-5.2 0-9.7-3.1-11.3-7.5l-6.5 5C9.6 39 16.2 43.5 24 43.5z"
        fill="#4CAF50"
      />
      <path
        d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.2-4.4 5.5l6 5c-.4.4 6.6-4.8 6.6-14.5 0-1.2-.1-2.3-.4-3.5z"
        fill="#1976D2"
      />
    </svg>
  );
}

export function CryptoLoginPage({ onLogin }: CryptoLoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function loginWithEmail(event: React.FormEvent) {
    event.preventDefault();
    if (!email) return;
    const name =
      email.split("@")[0].replace(/\b\w/g, (char) => char.toUpperCase()) ||
      "User";
    onLogin({ name, email });
  }

  return (
    <div className="crypto-dashboard__login">
      <Card className="crypto-dashboard__login-card" direction="vertical" padding="800" variant="stroke">
        <CoinboxLogo size={36} />

        <TextHeading>Welcome back</TextHeading>
        <TextSmall className="crypto-dashboard__muted">
          Sign in to access your portfolio
        </TextSmall>

        <Button onPress={() => onLogin({ name: "Alex Morgan", email: "alex.morgan@gmail.com" })} variant="neutral">
          <GoogleIcon />
          Continue with Google
        </Button>

        <div className="crypto-dashboard__login-divider">
          <span className="crypto-dashboard__login-divider-line" />
          <TextSmall>or</TextSmall>
          <span className="crypto-dashboard__login-divider-line" />
        </div>

        <form onSubmit={loginWithEmail}>
          <Flex direction="column" gap="300">
            <InputField
              isRequired
              label="Email"
              onChange={setEmail}
              placeholder="you@example.com"
              type="email"
              value={email}
            />
            <InputField
              label="Password"
              onChange={setPassword}
              placeholder="••••••••"
              type="password"
              value={password}
            />
            <Button type="submit">Sign in</Button>
          </Flex>
        </form>

        <TextSmall className="crypto-dashboard__muted">
          Don&apos;t have an account?{" "}
          <Link href="#">Create one</Link>
        </TextSmall>
      </Card>
    </div>
  );
}
