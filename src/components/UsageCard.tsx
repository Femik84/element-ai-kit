import { Paragraph, Heading } from "@unlayer/react-elements";
import { colors } from "../theme/colors";

interface UsageCardProps {
  title: string;
  value: string;
  unit?: string;
  limit?: string;
  color?: string;
}

export const UsageCard = ({
  title,
  value,
  unit = "",
  limit,
  color = colors.accent,
}: UsageCardProps) => {
  const elements = [
    <Paragraph
      key="usage-title"
      html={title}
      fontSize="12px"
      color={colors.textSecondary}
      textAlign="left"
      lineHeight="1.4"
    />,
    <div key="usage-spacer-1" style={{ height: "6px" }} />,
    <Heading
      key="usage-value"
      text={`${value} ${unit}`}
      headingType="h3"
      fontSize="24px"
      fontWeight={700}
      color={color}
      textAlign="left"
    />,
  ];

  if (limit) {
    elements.push(
      <div key="usage-spacer-2" style={{ height: "4px" }} />,
      <Paragraph
        key="usage-limit"
        html={limit}
        fontSize="11px"
        color={colors.textTertiary}
        textAlign="left"
      />,
    );
  }

  return elements;
};
