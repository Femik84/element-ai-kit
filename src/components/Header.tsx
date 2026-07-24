// Header.tsx
import React from "react";
import { Row, Column, ColumnLayouts, Image } from "@unlayer/react-elements";
import { colors } from "../theme/colors";

interface HeaderProps {
  logoUrl: string;
  logoWidth?: string;
  backgroundColor?: string;
  padding?: string;
}

export const Header: React.FC<HeaderProps> = ({
  logoUrl,
  logoWidth = "200px",
  backgroundColor = colors.white,
  padding = "44px 40px 24px 40px",
}) => {
  return (
    <Row
      layout={ColumnLayouts.OneColumn}
      backgroundColor={backgroundColor}
      padding={padding}
      borderBottomWidth="1px"
      borderBottomColor={colors.border}
      borderBottomStyle="solid"
    >
      <Column>
        <Image src={logoUrl} width={logoWidth} alt="Logo" textAlign="left" />
      </Column>
    </Row>
  );
};
