import React from "react";
import { Row, Column, Paragraph, Menu, Social } from "@unlayer/react-elements";
import { colors } from "../theme/colors";

interface FooterProps {
  companyName?: string;
  companyLocation?: string;
  socialLinks?: Array<{ name: string; url: string }>;
  menuItems?: Array<{ text: string; href: string }>;
  backgroundColor?: string;
  padding?: string;
}

export const Footer: React.FC<FooterProps> = ({
  companyName = "AI Kit",
  companyLocation = "San Francisco, CA",
  socialLinks = [
    { name: "Twitter", url: "https://twitter.com" },
    { name: "LinkedIn", url: "https://linkedin.com" },
    { name: "GitHub", url: "https://github.com" },
  ],
  menuItems = [
    { text: "Privacy", href: "#" },
    { text: "Terms", href: "#" },
    { text: "Contact", href: "#" },
  ],
  backgroundColor = colors.white,
  padding = "40px",
}) => {
  return (
    <Row
      cells={[6, 1]}
      backgroundColor={backgroundColor}
      padding={padding}
      borderTopWidth="1px"
      borderTopColor={colors.border}
      borderTopStyle="solid"
    >
      <Column>
        <Social
          icons={socialLinks}
          iconType="circle"
          iconSize={24}
          spacing={14}
          align="center"
        />
        <div style={{ height: "18px" }} />
        <Menu
          items={menuItems}
          layout="horizontal"
          separator="·"
          align="center"
        />
        <div style={{ height: "14px" }} />
        <Paragraph
          html={`${companyName} · ${companyLocation}`}
          fontSize="12px"
          color={colors.textTertiary}
          textAlign="center"
        />
        <Paragraph
          html={`© ${new Date().getFullYear()} Elements AI Kit. All rights reserved.`}
          fontSize="11px"
          color={colors.textTertiary}
          textAlign="center"
        />
      </Column>
      <Column />
    </Row>
  );
};
