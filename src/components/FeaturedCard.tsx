import { Paragraph, Heading } from "@unlayer/react-elements";
import { colors } from "../theme/colors";
import { icons } from "../theme/icon";
import type { IconName } from "../theme/icon";

interface FeatureCardProps {
  icon: IconName;
  title: string;
  description: string;
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return [
    <Paragraph key="icon" html={icons[icon]} textAlign="left" />,
    <div key="spacer-1" style={{ height: "16px" }} />,
    <Heading
      key="title"
      text={title}
      headingType="h3"
      fontSize="15px"
      fontWeight={600}
      color={colors.textPrimary}
      textAlign="left"
      letterSpacing="-0.1px"
    />,
    <div key="spacer-2" style={{ height: "6px" }} />,
    <Paragraph
      key="description"
      html={description}
      fontSize="13.5px"
      color={colors.textSecondary}
      textAlign="left"
      lineHeight="1.6"
    />,
  ];
}
