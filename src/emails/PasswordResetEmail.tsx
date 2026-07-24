import React from "react";
import {
  Email,
  Row,
  Column,
  ColumnLayouts,
  Paragraph,
} from "@unlayer/react-elements";
import {
  Header,
  Hero,
  DividerSection,
  PrimaryButton,
  Footer,
} from "../components";
import { AlertBox, alertBackgrounds } from "../components/AlertBox";
import { inlineIcons } from "../theme/icon";
import { colors } from "../theme/colors";

interface PasswordResetEmailProps {
  userName?: string;
  resetUrl?: string;
  expiresIn?: string;
  supportEmail?: string;
}

export const PasswordResetEmail: React.FC<PasswordResetEmailProps> = ({
  userName = "Friend",
  resetUrl = "https://example.com/reset/abc123xyz",
  expiresIn = "1 hour",
  supportEmail = "support@example.com",
}) => {
  return (
    <Email backgroundColor={colors.white} contentWidth="600px">
      <Header
        logoUrl="https://miro.medium.com/v2/resize:fit:1003/1*M20GkaLW-OBcz6-ifDAJEg.png"
        logoWidth="200px"
      />

      <Hero
        title="Reset Your Password"
        subtitle="Security matters to us"
        backgroundColor={colors.danger}
      />

      <Row
        layout={ColumnLayouts.OneColumn}
        backgroundColor={colors.white}
        padding="40px"
      >
        <Column>
          <Paragraph
            html={`Hi ${userName},`}
            fontSize="14px"
            color={colors.textPrimary}
          />
          <div style={{ height: "12px" }} />
          <Paragraph
            html="We received a request to reset your password. If you didn't make this request, you can safely ignore this email."
            fontSize="14px"
            color={colors.textSecondary}
            lineHeight="1.6"
          />
        </Column>
      </Row>

      <DividerSection />

      <Row
        layout={ColumnLayouts.OneColumn}
        backgroundColor={colors.white}
        padding="40px"
      >
        <Column backgroundColor={alertBackgrounds.warning} padding="16px">
          {AlertBox({
            type: "warning",
            icon: inlineIcons.shield,
            message: `This link expires in ${expiresIn}. Don't share it with anyone.`,
          })}
        </Column>
      </Row>

      <Row
        layout={ColumnLayouts.OneColumn}
        backgroundColor={colors.white}
        padding="40px"
      >
        <Column>
          {PrimaryButton({
            text: "Reset Password",
            href: resetUrl,
          })}
        </Column>
      </Row>

      <Row
        layout={ColumnLayouts.OneColumn}
        backgroundColor={colors.white}
        padding="0px 40px 20px 40px"
      >
        <Column>
          <Paragraph
            html={`Or copy this link:<br><code>${resetUrl}</code>`}
            fontSize="11px"
            color={colors.textTertiary}
            textAlign="center"
            lineHeight="1.6"
          />
        </Column>
      </Row>

      <DividerSection />

      <Row
        layout={ColumnLayouts.OneColumn}
        backgroundColor={colors.white}
        padding="40px"
      >
        <Column>
          <Paragraph
            html="<b>Security Tips:</b><br>• Never share your password with anyone<br>• Always use a strong, unique password<br>• Enable two-factor authentication for extra security"
            fontSize="12px"
            color={colors.textSecondary}
            lineHeight="1.8"
          />
        </Column>
      </Row>

      <DividerSection />

      <Row
        layout={ColumnLayouts.OneColumn}
        backgroundColor={colors.white}
        padding="40px"
      >
        <Column>
          <Paragraph
            html={`Questions? Contact our support team at <a href="mailto:${supportEmail}">${supportEmail}</a>`}
            fontSize="13px"
            color={colors.textSecondary}
            textAlign="center"
          />
        </Column>
      </Row>

      <Footer />
    </Email>
  );
};
