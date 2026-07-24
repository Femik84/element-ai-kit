# Elements AI Kit

**Live Demo:** [element-ai-kit.vercel.app](https://element-ai-kit.vercel.app/)

A collection of 7 production-ready, fully responsive email templates built with [Unlayer Elements](https://github.com/unlayer/elements) — purpose-built for AI startups and AI-powered products that need to send polished transactional and lifecycle emails to their users, without designing everything from scratch.

Browse templates in a live sidebar preview, copy the generated HTML, or download it and drop it straight into your email provider (Postmark, SendGrid, Resend, Mailgun, etc.).

> Built for the [Build with Elements Challenge](https://github.com/unlayer/elements)

---

## Why Elements AI Kit

AI products all tend to need the same handful of emails — welcoming a new user, warning them their credits are low, reporting weekly usage, inviting a teammate, confirming a renewal, resetting a password. Elements AI Kit gives you all of these out of the box:

- **7 ready-to-use templates**, purpose-written for AI/SaaS products
- **Consistent design system** — shared color tokens, icon set, and reusable components across every template
- **Live in-browser preview** with an interactive sidebar, so you can see exactly what the email looks like before you ship it
- **One-click copy or download** of the final HTML — paste it directly into your ESP
- **Fully responsive**, both the templates themselves and the kit's own preview UI (desktop + mobile)
- **Built entirely with Unlayer Elements** — every template is composed from `<Email>`, `<Row>`, `<Column>`, `<Heading>`, `<Paragraph>`, and other Elements primitives, rendered to email-safe HTML via `renderToHtml`

---

## Templates Included

| Template                 | Purpose                                                |
| ------------------------ | ------------------------------------------------------ |
| **Welcome Email**        | Warm onboarding email for new users                    |
| **Usage Report**         | Monthly usage and billing summary                      |
| **Credits Low**          | Alert users when they're about to run out of credits   |
| **Subscription Renewal** | Confirms an upcoming or completed subscription renewal |
| **Weekly Insights**      | Weekly performance/usage analytics digest              |
| **Team Invitation**      | Invite a teammate to join a workspace                  |
| **Password Reset**       | Secure password recovery email                         |

Each template is a self-contained React component in `src/emails/`, built from shared building blocks in `src/components/`.

---

## Screenshots

| Welcome Email                              | Usage Report                             | Credits Low                                    |
| ------------------------------------------ | ---------------------------------------- | ---------------------------------------------- |
| ![Welcome Email](./docs/welcome-email.jpg) | ![Usage Report](./docs/usage-report.jpg) | ![Credits Running Low](./docs/credits-low.jpg) |

| Subscription Renewal                                     | Weekly Insights                                | Team Invitation                                |
| -------------------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| ![Subscription Renewal](./docs/subscription-renewal.jpg) | ![Weekly Insights](./docs/weekly-insights.jpg) | ![Team Invitation](./docs/team-invitation.jpg) |

| Password Reset                               |
| -------------------------------------------- |
| ![Password Reset](./docs/password-reset.jpg) |

---

## Tech Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) — dev server & build tooling
- [Unlayer React Elements](https://github.com/unlayer/elements) — email component primitives, rendered to email-safe HTML via `renderToHtml`
- Custom design system: shared color tokens (`theme/colors.ts`) and a hand-built SVG icon set (`theme/icon.ts`)

---

## Project Structure

```
src/
├── assets/          # Logo, hero image, static assets
├── components/       # Shared, reusable email building blocks
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── FeatureCard.tsx
│   ├── StatCard.tsx
│   ├── UsageCard.tsx
│   ├── UsageProgress.tsx
│   ├── AlertBox.tsx
│   ├── InfoCard.tsx
│   ├── InvoiceTable.tsx
│   ├── PricingCard.tsx
│   ├── PrimaryButton.tsx
│   ├── SecondaryButton.tsx
│   ├── SocialLinks.tsx
│   ├── DividerSection.tsx
│   ├── EmptyState.tsx
│   ├── Footer.tsx
│   └── index.ts
├── emails/            # The 7 finished email templates
│   ├── WelcomeEmail.tsx
│   ├── UsageReportEmail.tsx
│   ├── CreditsLowEmail.tsx
│   ├── SubscriptionRenewalEmail.tsx
│   ├── WeeklyInsightsEmail.tsx
│   ├── TeamInvitationEmail.tsx
│   ├── PasswordResetEmail.tsx
│   └── index.ts
├── theme/
│   ├── colors.ts       # Shared color tokens
│   └── icon.ts         # Shared SVG icon set (badge + inline variants)
├── utils/
│   └── export.ts       # Copy-to-clipboard & HTML download helpers
├── App.tsx             # Sidebar + live preview UI
├── App.css
├── index.css
└── main.tsx
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/<your-username>/elements-ai-kit.git
cd elements-ai-kit
npm install
```

### Run locally

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for production

```bash
npm run build
npm run preview
```

---

## Using a Template

Every template is a plain React component that accepts props for personalization. For example:

```tsx
import { WelcomeEmail } from "./emails";

<WelcomeEmail userName="Ada" companyName="Your AI Startup" />;
```

To get the final email-safe HTML (e.g. to send via an ESP), the app renders each component with Unlayer's `renderToHtml`:

```tsx
import { renderToHtml } from "@unlayer/react-elements";
import { WelcomeEmail } from "./emails";

const html = renderToHtml(<WelcomeEmail userName="Ada" />, {
  title: "Welcome Email",
});
```

In the app itself, just select a template from the sidebar, then use **Copy HTML** or **Download** to grab the rendered output.

---

## Built With Elements

This project was built for and powered by [Unlayer Elements](https://github.com/unlayer/elements) — every template here is composed entirely from Elements primitives (`Email`, `Row`, `Column`, `Heading`, `Paragraph`, `Image`, and more).

Shared with **#BuiltWithElements**.

---

## License

MIT
