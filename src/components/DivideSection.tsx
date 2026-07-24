import React from "react";
import { Row, Column, ColumnLayouts, Divider } from "@unlayer/react-elements";
import { colors } from "../theme/colors";

interface DividerSectionProps {
  padding?: string;
  color?: string;
  width?: string;
}

export const DividerSection: React.FC<DividerSectionProps> = ({
  padding = "8px 40px",
  color = colors.border,
  width = "1px",
}) => {
  return (
    <Row
      layout={ColumnLayouts.OneColumn}
      backgroundColor={colors.white}
      padding={padding}
    >
      <Column>
        <Divider
          borderTopWidth={width}
          borderTopColor={color}
          borderTopStyle="solid"
        />
      </Column>
    </Row>
  );
};
