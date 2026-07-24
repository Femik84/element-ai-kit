import { Button } from "@unlayer/react-elements";
import { colors } from "../theme/colors";

interface SecondaryButtonProps {
  text: string;
  href: string;
  backgroundColor?: string;
  hoverBackgroundColor?: string;
  color?: string;
  fontSize?: string;
  padding?: string;
  borderRadius?: string;
}

export function SecondaryButton({
  text,
  href,
  backgroundColor = colors.surfaceDark,
  hoverBackgroundColor = colors.border,
  color = colors.textPrimary,
  fontSize = "14px",
  padding = "12px 32px",
  borderRadius = "6px",
}: SecondaryButtonProps) {
  return (
    <Button
      text={text}
      href={href}
      backgroundColor={backgroundColor}
      hoverBackgroundColor={hoverBackgroundColor}
      color={color}
      hoverColor={colors.textPrimary}
      fontSize={fontSize}
      fontWeight={600}
      padding={padding}
      borderRadius={borderRadius}
      textAlign="center"
    />
  );
}
