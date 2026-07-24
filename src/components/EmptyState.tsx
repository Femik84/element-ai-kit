import React from "react";
import {
  Row,
  Column,
  ColumnLayouts,
  Heading,
  Paragraph,
} from "@unlayer/react-elements";
import { colors } from "../theme/colors";

interface EmptyStateProps {
  icon?: string;
  title: string;
  message?: string;
  backgroundColor?: string;
  padding?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = "📭",
  title,
  message,
  backgroundColor = colors.surfaceLight,
  padding = "40px 20px",
}) => {
  return (
    <Row
      layout={ColumnLayouts.OneColumn}
      backgroundColor={backgroundColor}
      padding={padding}
    >
      <Column>
        <Paragraph html={icon} fontSize="40px" textAlign="center" />
        <div style={{ height: "16px" }} />
        <Heading
          text={title}
          headingType="h2"
          fontSize="18px"
          fontWeight={600}
          color={colors.textPrimary}
          textAlign="center"
        />
        {message && (
          <>
            <div style={{ height: "8px" }} />
            <Paragraph
              html={message}
              fontSize="14px"
              color={colors.textSecondary}
              textAlign="center"
              lineHeight="1.5"
            />
          </>
        )}
      </Column>
    </Row>
  );
};
