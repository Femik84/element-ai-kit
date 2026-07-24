import React from "react";
import { Row, Column, Heading, Paragraph } from "@unlayer/react-elements";
import { colors } from "../theme/colors";

interface HeroProps {
  title: string;
  subtitle?: string;
  backgroundColor?: string;
  borderRadius?: string;
  outerPadding?: string;
  innerPadding?: string;
}

export const Hero: React.FC<HeroProps> = ({
  title,
  subtitle = "",
  backgroundColor = colors.accent,
  borderRadius = "20px",
  outerPadding = "24px 40px",
  innerPadding = "56px 40px",
}) => {
  return (
    <Row cells={[10, 1]} backgroundColor={colors.white} padding={outerPadding}>
      <Column
        backgroundColor={backgroundColor}
        borderRadius={borderRadius}
        padding={innerPadding}
      >
        <Heading
          text={title}
          headingType="h1"
          fontSize="28px"
          fontWeight={700}
          color={colors.white}
          textAlign="center"
          lineHeight="1.35"
          letterSpacing="-0.3px"
        />
        <div style={{ height: "14px" }} />
        <Paragraph
          html={subtitle}
          fontSize="15px"
          color="rgba(255,255,255,0.85)"
          textAlign="center"
          lineHeight="1.6"
        />
      </Column>
      <Column />
    </Row>
  );
};
