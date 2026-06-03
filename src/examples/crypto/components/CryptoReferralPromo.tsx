import { AssetAvatar } from "compositions";
import { Flex } from "layout";
import {
  Button,
  Dialog,
  DialogBody,
  DialogClose,
  DialogModal,
  DialogTitle,
  Text,
  TextSmall,
  TextTitlePage,
} from "primitives";

export type CryptoReferralPromoProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function CryptoReferralPromo({
  isOpen,
  onClose,
}: CryptoReferralPromoProps) {
  return (
    <DialogModal
      isDismissable
      isOpen={isOpen}
      onOpenChange={(open) => !open && onClose()}
    >
      <Dialog>
        <Flex alignPrimary="space-between" alignSecondary="center" gap="300">
          <DialogTitle>Referral Promo</DialogTitle>
          <DialogClose onPress={onClose} />
        </Flex>

        <DialogBody>
          <Flex
            alignPrimary="center"
            alignSecondary="center"
            direction="column"
            gap="400"
          >
            <div className="crypto-dashboard__referral-avatar">
              <div className="crypto-dashboard__referral-avatar-glow">
                <AssetAvatar color="#F7931A" size="large" symbol="BTC" />
              </div>
            </div>

            <Flex
              alignPrimary="center"
              alignSecondary="center"
              direction="column"
              gap="200"
            >
              <TextTitlePage className="crypto-dashboard__referral-heading">
                $25 in Bitcoin
              </TextTitlePage>
              <Text className="crypto-dashboard__muted crypto-dashboard__referral-text">
                Invite a friend to Coinbox and you'll both receive $25 worth of
                Bitcoin when they complete their first trade.
              </Text>
            </Flex>

            <div className="crypto-dashboard__referral-code">
              <TextSmall className="crypto-dashboard__muted">
                Your referral code
              </TextSmall>
              <Text className="crypto-dashboard__referral-code-value">
                COINBOX25
              </Text>
            </div>

            <Flex direction="column" gap="200" className="crypto-dashboard__referral-actions">
              <Button onPress={onClose}>Share invite link</Button>
              <Button variant="secondary" onPress={onClose}>
                Maybe later
              </Button>
            </Flex>
          </Flex>
        </DialogBody>
      </Dialog>
    </DialogModal>
  );
}
