import { Button } from "@unlayer/react-elements";
import { colors } from "../theme/colors";

interface PrimaryButtonProps {
  text: string;
  href: string;
  backgroundColor?: string;
  hoverBackgroundColor?: string;
  fontSize?: string;
  padding?: string;
  borderRadius?: string;
}

export function PrimaryButton({
  text,
  href,
  backgroundColor = colors.accent,
  hoverBackgroundColor = colors.accentDark,
  fontSize = "14.5px",
  padding = "14px 34px",
  borderRadius = "10px",
}: PrimaryButtonProps) {
  return (
    <Button
      text={text}
      href={href}
      backgroundColor={backgroundColor}
      hoverBackgroundColor={hoverBackgroundColor}
      color={colors.white}
      hoverColor={colors.white}
      fontSize={fontSize}
      fontWeight={600}
      padding={padding}
      borderRadius={borderRadius}
      textAlign="center"
    />
  );
}
