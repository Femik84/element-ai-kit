// WelcomeEmail.tsx
import React from "react";
import { Email, Row, Column, ColumnLayouts } from "@unlayer/react-elements";
import {
  Header,
  Hero,
  FeatureCard,
  DividerSection,
  PrimaryButton,
  Footer,
} from "../components";
import { colors } from "../theme/colors";

interface WelcomeEmailProps {
  userName?: string;
  companyName?: string;
}

const cardBorder = {
  borderTopWidth: "1px",
  borderTopColor: colors.border,
  borderTopStyle: "solid" as const,
  borderBottomWidth: "1px",
  borderBottomColor: colors.border,
  borderBottomStyle: "solid" as const,
  borderLeftWidth: "1px",
  borderLeftColor: colors.border,
  borderLeftStyle: "solid" as const,
  borderRightWidth: "1px",
  borderRightColor: colors.border,
  borderRightStyle: "solid" as const,
};

const cardColumnProps = {
  backgroundColor: colors.white,
  border: cardBorder,
  borderRadius: "16px",
  padding: "28px",
};

export const WelcomeEmail: React.FC<WelcomeEmailProps> = ({
  userName = "Friend",
  companyName = "Elements AI Kit",
}) => {
  return (
    <Email backgroundColor={colors.surfaceLight} contentWidth="600px">
      <Header
        logoUrl="https://miro.medium.com/v2/resize:fit:1003/1*M20GkaLW-OBcz6-ifDAJEg.png"
        logoWidth="200px"
      />

      <Hero
        title={`Welcome to ${companyName}`}
        subtitle={`Hi ${userName}, we're excited to have you on board. Get started with AI-powered insights.`}
      />

      <Row
        layout={ColumnLayouts.OneColumn}
        backgroundColor={colors.white}
        padding="32px 40px 8px 40px"
      >
        <Column {...cardColumnProps}>
          {FeatureCard({
            icon: "rocket",
            title: "Get started quickly",
            description:
              "Set up your account and start generating AI-powered emails in minutes — no complex setup required.",
          })}
        </Column>
      </Row>

      <Row
        layout={ColumnLayouts.ThreeEqual}
        backgroundColor={colors.white}
        padding="16px 40px 8px 40px"
      >
        <Column {...cardColumnProps} padding="24px">
          {FeatureCard({
            icon: "bolt",
            title: "Lightning fast",
            description: "Generate emails instantly with our AI engine.",
          })}
        </Column>
        <Column {...cardColumnProps} padding="24px">
          {FeatureCard({
            icon: "shield",
            title: "Secure",
            description: "Your data is encrypted and protected end to end.",
          })}
        </Column>
        <Column {...cardColumnProps} padding="24px">
          {FeatureCard({
            icon: "chart",
            title: "Analytics",
            description: "Track performance with detailed, real-time metrics.",
          })}
        </Column>
      </Row>

      <DividerSection />

      <Row
        layout={ColumnLayouts.OneColumn}
        backgroundColor={colors.white}
        padding="16px 40px 44px 40px"
      >
        <Column>
          {PrimaryButton({
            text: "Start using Elements AI",
            href: "https://example.com/dashboard",
          })}
        </Column>
      </Row>

      <Footer companyName={companyName} />
    </Email>
  );
};
