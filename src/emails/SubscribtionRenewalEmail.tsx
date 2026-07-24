import React from "react";
import {
  Email,
  Row,
  Column,
  ColumnLayouts,
  Heading,
  Paragraph,
} from "@unlayer/react-elements";
import {
  Header,
  Hero,
  InfoCard,
  DividerSection,
  PrimaryButton,
  SecondaryButton,
  Footer,
} from "../components";
import { icons } from "../theme/icon";
import { colors } from "../theme/colors";

interface SubscriptionRenewalEmailProps {
  userName?: string;
  planName?: string;
  renewalDate?: string;
  amount?: number;
  currency?: string;
  paymentMethod?: string;
}

export const SubscriptionRenewalEmail: React.FC<
  SubscriptionRenewalEmailProps
> = ({
  userName = "Friend",
  planName = "Professional",
  renewalDate = "August 1, 2024",
  amount = 99.99,
  currency = "$",
  paymentMethod = "Visa ending in 4242",
}) => {
  return (
    <Email backgroundColor={colors.white} contentWidth="600px">
      <Header
        logoUrl="https://miro.medium.com/v2/resize:fit:1003/1*M20GkaLW-OBcz6-ifDAJEg.png"
        logoWidth="200px"
      />

      <Hero
        title="Subscription Renewal Confirmation"
        subtitle="Your plan will renew soon"
        backgroundColor={colors.accent}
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
            html="Your subscription is set to renew. Here are the details:"
            fontSize="14px"
            color={colors.textSecondary}
            lineHeight="1.6"
          />
        </Column>
      </Row>

      <DividerSection />

      <Row
        layout={ColumnLayouts.TwoEqual}
        backgroundColor={colors.white}
        padding="40px"
      >
        <Column backgroundColor={colors.surfaceLight} padding="20px">
          {InfoCard({
            label: "Plan",
            value: planName,
            icon: icons.box,
          })}
        </Column>
        <Column backgroundColor={colors.surfaceLight} padding="20px">
          {InfoCard({
            label: "Renewal Date",
            value: renewalDate,
            icon: icons.calendar,
          })}
        </Column>
      </Row>

      <DividerSection />

      <Row
        layout={ColumnLayouts.TwoEqual}
        backgroundColor={colors.white}
        padding="40px"
      >
        <Column backgroundColor={colors.surfaceLight} padding="20px">
          {InfoCard({
            label: "Amount",
            value: `${currency}${amount.toFixed(2)}`,
            icon: icons.creditCard,
            color: colors.accent,
          })}
        </Column>
        <Column backgroundColor={colors.surfaceLight} padding="20px">
          {InfoCard({
            label: "Payment Method",
            value: paymentMethod,
            icon: icons.bank,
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
          <Heading
            text="What's included?"
            headingType="h3"
            fontSize="16px"
            fontWeight={600}
            color={colors.textPrimary}
          />
          <div style={{ height: "12px" }} />
          <Paragraph
            html="✓ Unlimited API requests<br>✓ Advanced analytics<br>✓ Priority support<br>✓ Custom integrations"
            fontSize="13px"
            color={colors.textSecondary}
            lineHeight="1.8"
          />
        </Column>
      </Row>

      <DividerSection />

      <Row
        layout={ColumnLayouts.TwoEqual}
        backgroundColor={colors.white}
        padding="40px 20px"
      >
        <Column>
          {PrimaryButton({
            text: "Manage Subscription",
            href: "https://example.com/settings/subscription",
            fontSize: "13px",
          })}
        </Column>
        <Column>
          {SecondaryButton({
            text: "Update Payment",
            href: "https://example.com/settings/billing",
            fontSize: "13px",
          })}
        </Column>
      </Row>

      <Footer />
    </Email>
  );
};
