import { Paragraph } from "@unlayer/react-elements";
import { colors } from "../theme/colors";

interface InfoCardProps {
  label: string;
  value: string;
  icon?: string;
  color?: string;
}

export const InfoCard = ({
  label,
  value,
  icon,
  color = colors.accent,
}: InfoCardProps) => {
  const elements = [];

  if (icon) {
    elements.push(
      <Paragraph
        key="info-icon"
        html={icon}
        fontSize="20px"
        textAlign="left"
      />,
      <div key="info-icon-spacer" style={{ height: "8px" }} />,
    );
  }

  elements.push(
    <Paragraph
      key="info-label"
      html={label}
      fontSize="12px"
      color={colors.textSecondary}
      textAlign="left"
    />,
    <Paragraph
      key="info-value"
      html={value}
      fontSize="18px"
      fontWeight={700}
      color={color}
      textAlign="left"
    />,
  );

  return elements;
};
