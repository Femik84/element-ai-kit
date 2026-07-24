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
  StatCard,
  DividerSection,
  PrimaryButton,
  InvoiceTable,
  Footer,
} from "../components";
import { colors } from "../theme/colors";

interface UsageReportEmailProps {
  userName?: string;
  month?: string;
  apiRequests?: number;
  tokensProcessed?: number;
  creditsUsed?: number;
  monthlyCost?: number;
  currency?: string;
}

export const UsageReportEmail: React.FC<UsageReportEmailProps> = ({
  userName = "Friend",
  month = "July 2024",
  apiRequests = 15847,
  tokensProcessed = 2847593,
  creditsUsed = 456,
  monthlyCost = 149.99,
  currency = "$",
}) => {
  const invoiceItems = [
    { name: "API Requests", quantity: 15847, price: 0.002, total: 31.69 },
    { name: "Token Processing", quantity: 2847, price: 0.02, total: 56.95 },
    { name: "Premium Features", quantity: 1, price: 60.0, total: 60.0 },
  ];

  return (
    <Email backgroundColor={colors.white} contentWidth="600px">
      <Header
        logoUrl="https://miro.medium.com/v2/resize:fit:1003/1*M20GkaLW-OBcz6-ifDAJEg.png"
        logoWidth="200px"
      />

      <Hero
        title="Your Usage Report"
        subtitle={`${month} – Here's what you've accomplished`}
        backgroundColor={colors.secondary}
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
            html="Here's your usage summary for this month. You've made great progress with our platform!"
            fontSize="14px"
            color={colors.textSecondary}
            lineHeight="1.6"
          />
        </Column>
      </Row>

      <DividerSection />

      <Row
        layout={ColumnLayouts.ThreeEqual}
        backgroundColor={colors.white}
        padding="40px 20px"
      >
        <Column>
          {StatCard({
            stat: `${(apiRequests / 1000).toFixed(1)}K`,
            label: "API Requests",
          })}
        </Column>
        <Column>
          {StatCard({
            stat: `${(tokensProcessed / 1000000).toFixed(2)}M`,
            label: "Tokens Processed",
          })}
        </Column>
        <Column>
          {StatCard({
            stat: `${creditsUsed}`,
            label: "Credits Used",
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
            text="Detailed Breakdown"
            headingType="h2"
            fontSize="18px"
            fontWeight={700}
            color={colors.textPrimary}
          />
          <div style={{ height: "20px" }} />
          {InvoiceTable({
            items: invoiceItems,
            subtotal: 148.64,
            tax: 1.35,
            total: monthlyCost,
            currency,
            fontSize: "15px",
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
            text: "Start using Elements AI",
            href: "https://example.com/dashboard",
          })}
        </Column>
      </Row>

      <Footer />
    </Email>
  );
};
