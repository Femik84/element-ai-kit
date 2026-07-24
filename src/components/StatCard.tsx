import { Heading, Paragraph } from "@unlayer/react-elements";
import { colors } from "../theme/colors";

interface StatCardProps {
  stat: string;
  label: string;
}

export const StatCard = ({ stat, label }: StatCardProps) => [
  <Heading
    key="stat-value"
    text={stat}
    headingType="h2"
    fontSize="28px"
    fontWeight={700}
    color={colors.accent}
    textAlign="center"
    lineHeight="1.2"
  />,
  <div key="stat-spacer" style={{ height: "8px" }} />,
  <Paragraph
    key="stat-label"
    html={label}
    fontSize="13px"
    color={colors.textSecondary}
    textAlign="center"
  />,
];
