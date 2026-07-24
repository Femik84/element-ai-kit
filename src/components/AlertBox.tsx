/* eslint-disable react-refresh/only-export-components */
import { Paragraph } from "@unlayer/react-elements";
import { colors } from "../theme/colors";

export type AlertType = "info" | "success" | "warning" | "danger";

export const alertBackgrounds: Record<AlertType, string> = {
  info: "#EFF6FF",
  success: "#F0FDF4",
  warning: "#FFFBEB",
  danger: "#FEF2F2",
};

export const alertBorders: Record<AlertType, string> = {
  info: colors.info,
  success: colors.success,
  warning: colors.warning,
  danger: colors.danger,
};

const alertTextColors: Record<AlertType, string> = {
  info: "#0C4A6E",
  success: "#166534",
  warning: "#78350F",
  danger: "#7F1D1D",
};

interface AlertBoxProps {
  message: string;
  type?: AlertType;
  icon?: string;
}

export const AlertBox = ({
  message,
  type = "info",
  icon = "⚠️",
}: AlertBoxProps) => {
  return [
    <Paragraph
      key="alert-message"
      html={`${icon}&nbsp;&nbsp;${message}`}
      fontSize="14px"
      color={alertTextColors[type]}
      lineHeight="1.5"
    />,
  ];
};
