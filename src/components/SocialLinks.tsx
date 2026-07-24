import React from "react";
import { Row, Column, ColumnLayouts, Social } from "@unlayer/react-elements";
import { colors } from "../theme/colors";

interface SocialLinksProps {
  links: Array<{ name: string; url: string }>;
  size?: number;
  spacing?: number;
  alignment?: "left" | "center" | "right";
  backgroundColor?: string;
  padding?: string;
}

export const SocialLinks: React.FC<SocialLinksProps> = ({
  links,
  size = 32,
  spacing = 16,
  alignment = "center",
  backgroundColor = colors.background,
  padding = "20px 40px",
}) => {
  return (
    <Row
      layout={ColumnLayouts.OneColumn}
      backgroundColor={backgroundColor}
      padding={padding}
    >
      <Column>
        <Social
          icons={links}
          iconType="circle"
          iconSize={size}
          spacing={spacing}
          align={alignment}
        />
      </Column>
    </Row>
  );
};
