import React from "react";
import {
  Row,
  Column,
  ColumnLayouts,
  Heading,
  Paragraph,
  Button,
} from "@unlayer/react-elements";
import { colors } from "../theme/colors";

interface PricingCardProps {
  name: string;
  price: string;
  description: string;
  features: string[];
  ctaText?: string;
  ctaHref?: string;
  highlighted?: boolean;
  backgroundColor?: string;
  padding?: string;
}

export const PricingCard: React.FC<PricingCardProps> = ({
  name,
  price,
  description,
  features,
  ctaText = "Get Started",
  ctaHref = "#",
  highlighted = false,
  backgroundColor = highlighted ? colors.accent : colors.surfaceLight,
  padding = "32px 24px",
}) => {
  const textColor = highlighted ? colors.white : colors.textPrimary;
  const secondaryColor = highlighted
    ? "rgba(255,255,255,0.8)"
    : colors.textSecondary;

  return (
    <Row
      layout={ColumnLayouts.OneColumn}
      backgroundColor={backgroundColor}
      padding={padding}
    >
      <Column>
        <Heading
          text={name}
          headingType="h3"
          fontSize="18px"
          fontWeight={700}
          color={textColor}
          textAlign="center"
        />
        <div style={{ height: "12px" }} />
        <Heading
          text={price}
          headingType="h2"
          fontSize="32px"
          fontWeight={700}
          color={textColor}
          textAlign="center"
        />
        <div style={{ height: "12px" }} />
        <Paragraph
          html={description}
          fontSize="13px"
          color={secondaryColor}
          textAlign="center"
          lineHeight="1.5"
        />
        <div style={{ height: "20px" }} />
        {features.map((feature, idx) => (
          <div key={idx}>
            <Paragraph
              html={`✓ ${feature}`}
              fontSize="12px"
              color={secondaryColor}
              textAlign="center"
            />
            <div style={{ height: "6px" }} />
          </div>
        ))}
        <div style={{ height: "12px" }} />
        <Button
          text={ctaText}
          href={ctaHref}
          backgroundColor={highlighted ? colors.white : colors.accent}
          color={highlighted ? colors.accent : colors.white}
          fontSize="13px"
          fontWeight={600}
          padding="10px 24px"
          borderRadius="6px"
          textAlign="center"
        />
      </Column>
    </Row>
  );
};
