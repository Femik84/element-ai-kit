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
  UsageCard,
  DividerSection,
  PrimaryButton,
  Footer,
} from "../components";
import { AlertBox, alertBackgrounds } from "../components/AlertBox";
import { inlineIcons } from "../theme/icon";
import { colors } from "../theme/colors";

interface WeeklyInsightsEmailProps {
  userName?: string;
  weekOf?: string;
  totalPrompts?: number;
  bestModel?: string;
  avgResponseTime?: string;
  successRate?: number;
}

export const WeeklyInsightsEmail: React.FC<WeeklyInsightsEmailProps> = ({
  userName = "Friend",
  weekOf = "July 22-28, 2024",
  totalPrompts = 847,
  bestModel = "GPT-4 Turbo",
  avgResponseTime = "240ms",
  successRate = 98.7,
}) => {
  return (
    <Email backgroundColor={colors.white} contentWidth="600px">
      <Header
        logoUrl="https://miro.medium.com/v2/resize:fit:1003/1*M20GkaLW-OBcz6-ifDAJEg.png"
        logoWidth="200px"
      />

      <Hero
        title="Your Weekly AI Insights"
        subtitle={`Week of ${weekOf}`}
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
            html="Here's a summary of your AI usage and performance this week."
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
          {StatCard({ stat: String(totalPrompts), label: "Total Prompts" })}
        </Column>
        <Column>
          {StatCard({
            stat: successRate.toFixed(1) + "%",
            label: "Success Rate",
          })}
        </Column>
        <Column>
          {StatCard({ stat: avgResponseTime, label: "Avg Response" })}
        </Column>
      </Row>

      <DividerSection />

      <Row
        layout={ColumnLayouts.OneColumn}
        backgroundColor={colors.white}
        padding="40px 40px 20px 40px"
      >
        <Column>
          <Heading
            text="Performance Highlights"
            headingType="h2"
            fontSize="18px"
            fontWeight={700}
            color={colors.textPrimary}
          />
        </Column>
      </Row>

      <Row
        layout={ColumnLayouts.OneColumn}
        backgroundColor={colors.white}
        padding="0px 40px 40px 40px"
      >
        <Column backgroundColor={colors.surfaceLight} padding="20px">
          {UsageCard({
            title: "Best Performing Model",
            value: bestModel,
          })}
        </Column>
      </Row>

      <DividerSection />

      <Row
        layout={ColumnLayouts.OneColumn}
        backgroundColor={colors.white}
        padding="40px"
      >
        <Column backgroundColor={alertBackgrounds.success} padding="16px">
          {AlertBox({
            type: "success",
            icon: inlineIcons.check,
            message:
              "Great performance this week! Your success rate is above average. Keep it up!",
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
            text="This Week's Top Insights"
            headingType="h3"
            fontSize="16px"
            fontWeight={600}
            color={colors.textPrimary}
          />
          <div style={{ height: "12px" }} />
          <Paragraph
            html="<b>1. Model Efficiency</b><br>GPT-4 Turbo is delivering the best results for your use case.<br><br><b>2. Cost Optimization</b><br>Consider using Claude 3 Haiku for simpler tasks to reduce costs.<br><br><b>3. Error Patterns</b><br>API timeout errors decreased by 15% this week."
            fontSize="13px"
            color={colors.textSecondary}
            lineHeight="1.8"
          />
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
            text: "View Full Analytics",
            href: "https://example.com/analytics",
          })}
        </Column>
      </Row>

      <Footer />
    </Email>
  );
};
