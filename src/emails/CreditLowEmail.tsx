import React from "react";
import {
  Email,
  Row,
  Column,
  ColumnLayouts,
  Paragraph,
} from "@unlayer/react-elements";
import {
  Header,
  Hero,
  UsageProgress,
  DividerSection,
  PrimaryButton,
  FeatureCard,
  Footer,
} from "../components";
import { AlertBox, alertBackgrounds } from "../components/AlertBox";
import { inlineIcons } from "../theme/icon";
import { colors } from "../theme/colors";

interface CreditsLowEmailProps {
  userName?: string;
  creditsRemaining?: number;
  creditsTotal?: number;
  daysUntilReset?: number;
}

export const CreditsLowEmail: React.FC<CreditsLowEmailProps> = ({
  userName = "Friend",
  creditsRemaining = 125,
  creditsTotal = 1000,
  daysUntilReset = 8,
}) => {
  return (
    <Email backgroundColor={colors.white} contentWidth="600px">
      <Header
        logoUrl="https://miro.medium.com/v2/resize:fit:1003/1*M20GkaLW-OBcz6-ifDAJEg.png"
        logoWidth="200px"
      />

      <Hero
        title="Your Credits are Running Low"
        subtitle="Time to top up your account"
        backgroundColor={colors.warning}
      />

      <Row
        layout={ColumnLayouts.OneColumn}
        backgroundColor={colors.white}
        padding="40px"
      >
        <Column>
          <Paragraph
            html={`Hi ${userName},`}
            fontSize="14px"
            color={colors.textPrimary}
          />
          <div style={{ height: "12px" }} />
          <Paragraph
            html={`You're running low on credits. You have ${creditsRemaining} credits remaining (${((creditsRemaining / creditsTotal) * 100).toFixed(1)}% of your monthly limit).`}
            fontSize="14px"
            color={colors.textSecondary}
            lineHeight="1.6"
          />
        </Column>
      </Row>

      <DividerSection />

      <Row
        layout={ColumnLayouts.OneColumn}
        backgroundColor={colors.white}
        padding="40px"
      >
        <Column backgroundColor={colors.surfaceLight} padding="20px">
          {UsageProgress({
            label: "Monthly Credits",
            used: creditsTotal - creditsRemaining,
            total: creditsTotal,
            unit: "credits",
            color: colors.warning,
          })}
        </Column>
      </Row>

      <DividerSection />

      <Row
        layout={ColumnLayouts.OneColumn}
        backgroundColor={colors.white}
        padding="40px"
      >
        <Column backgroundColor={alertBackgrounds.warning} padding="16px">
          {AlertBox({
            type: "warning",
            icon: inlineIcons.bolt,
            message: `Your credits will reset in ${daysUntilReset} days. Upgrade now to avoid service interruption.`,
          })}
        </Column>
      </Row>

      <DividerSection />

      <Row
        layout={ColumnLayouts.TwoEqual}
        backgroundColor={colors.white}
        padding="40px 20px"
      >
        <Column backgroundColor={colors.surfaceLight} padding="20px">
          {FeatureCard({
            icon: "star",
            title: "Pro Plan",
            description: "10K credits/month + priority support",
          })}
        </Column>
        <Column backgroundColor={colors.surfaceLight} padding="20px">
          {FeatureCard({
            icon: "rocket",
            title: "Enterprise",
            description: "Unlimited + dedicated account manager",
          })}
        </Column>
      </Row>

      <DividerSection />

      <Row
        layout={ColumnLayouts.OneColumn}
        backgroundColor={colors.white}
        padding="40px"
      >
        <Column>
          {PrimaryButton({
            text: "Upgrade Now",
            href: "https://example.com/upgrade",
          })}
        </Column>
      </Row>

      <Footer />
    </Email>
  );
};
