import React from "react";
import {
  Email,
  Row,
  Column,
  ColumnLayouts,
  Heading,
  Paragraph,
} from "@unlayer/react-elements";
import {
  Header,
  Hero,
  InfoCard,
  DividerSection,
  PrimaryButton,
  Footer,
} from "../components";
import { AlertBox, alertBackgrounds } from "../components/AlertBox";
import { icons, inlineIcons } from "../theme/icon";
import { colors } from "../theme/colors";

interface TeamInvitationEmailProps {
  inviteeEmail?: string;
  inviterName?: string;
  workspaceName?: string;
  role?: string;
  expiresIn?: string;
  inviteUrl?: string;
}

export const TeamInvitationEmail: React.FC<TeamInvitationEmailProps> = ({
  inviterName = "Sarah Johnson",
  workspaceName = "Acme AI Team",
  role = "Editor",
  expiresIn = "7 days",
  inviteUrl = "https://example.com/invite/abc123",
}) => {
  return (
    <Email backgroundColor={colors.white} contentWidth="600px">
      <Header
        logoUrl="https://miro.medium.com/v2/resize:fit:1003/1*M20GkaLW-OBcz6-ifDAJEg.png"
        logoWidth="200px"
      />

      <Hero
        title="You're Invited!"
        subtitle={`Join ${workspaceName} on Elements AI Kit`}
        backgroundColor={colors.accent}
      />

      <Row
        layout={ColumnLayouts.OneColumn}
        backgroundColor={colors.white}
        padding="40px"
      >
        <Column>
          <Paragraph
            html={`Hello,`}
            fontSize="14px"
            color={colors.textPrimary}
          />
          <div style={{ height: "12px" }} />
          <Paragraph
            html={`<b>${inviterName}</b> has invited you to join the <b>${workspaceName}</b> workspace as an <b>${role}</b>.`}
            fontSize="14px"
            color={colors.textSecondary}
            lineHeight="1.6"
          />
        </Column>
      </Row>

      <DividerSection />

      <Row
        layout={ColumnLayouts.TwoEqual}
        backgroundColor={colors.white}
        padding="40px"
      >
        <Column backgroundColor={colors.surfaceLight} padding="20px">
          {InfoCard({
            label: "Workspace",
            value: workspaceName,
            icon: icons.building,
          })}
        </Column>
        <Column backgroundColor={colors.surfaceLight} padding="20px">
          {InfoCard({
            label: "Your Role",
            value: role,
            icon: icons.person,
          })}
        </Column>
      </Row>

      <DividerSection />

      <Row
        layout={ColumnLayouts.OneColumn}
        backgroundColor={colors.white}
        padding="40px"
      >
        <Column backgroundColor={alertBackgrounds.info} padding="16px">
          {AlertBox({
            type: "info",
            icon: inlineIcons.clock,
            message: `This invitation expires in ${expiresIn}. Accept it before then.`,
          })}
        </Column>
      </Row>

      <DividerSection />

      <Row
        layout={ColumnLayouts.OneColumn}
        backgroundColor={colors.white}
        padding="40px"
      >
        <Column>
          <Heading
            text="About This Role"
            headingType="h3"
            fontSize="16px"
            fontWeight={600}
            color={colors.textPrimary}
          />
          <div style={{ height: "12px" }} />
          <Paragraph
            html={`As an ${role}, you'll be able to:<br>✓ Create and edit templates<br>✓ View team analytics<br>✓ Manage credentials`}
            fontSize="13px"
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
          {PrimaryButton({
            text: "Accept Invitation",
            href: inviteUrl,
          })}
        </Column>
      </Row>

      <Footer />
    </Email>
  );
};
