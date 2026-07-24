import { Html } from "@unlayer/react-elements";
import { colors } from "../theme/colors";

interface UsageProgressProps {
  label: string;
  used: number;
  total: number;
  unit?: string;
  color?: string;
}

export const UsageProgress = ({
  label,
  used,
  total,
  unit = "",
  color = colors.accent,
}: UsageProgressProps) => {
  const percentage = (used / total) * 100;
  const safePercentage = Math.min(Math.max(percentage, 0), 100);

  return [
    <Html
      key="usage-header"
      html={`
        <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
          <tr>
            <td style="font-size:12px; font-weight:600; color:${colors.textPrimary}; text-align:left;">
              ${label}
            </td>
            <td style="font-size:12px; color:${colors.textSecondary}; text-align:right;">
              ${used} / ${total} ${unit}
            </td>
          </tr>
        </table>
      `}
    />,
    <div key="usage-spacer" style={{ height: "10px" }} />,
    <Html
      key="usage-bar"
      html={`
        <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
          <tr>
            <td style="background-color: ${colors.border}; height: 8px; border-radius: 4px; overflow: hidden;">
              <table width="${safePercentage}%" cellpadding="0" cellspacing="0" style="height: 8px; background-color: ${color}; border-radius: 4px;"></table>
            </td>
          </tr>
        </table>
      `}
    />,
  ];
};
