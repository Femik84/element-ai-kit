import React, { useEffect, useRef, useState } from "react";
import {
  WelcomeEmail,
  UsageReportEmail,
  CreditsLowEmail,
  SubscriptionRenewalEmail,
  WeeklyInsightsEmail,
  TeamInvitationEmail,
  PasswordResetEmail,
} from "./emails";
import { renderToHtml } from "@unlayer/react-elements";
import { downloadHtmlFile, copyToClipboard } from "./utils/export";
import "./App.css";

type EmailTemplate =
  | "welcome"
  | "usage-report"
  | "credits-low"
  | "subscription-renewal"
  | "weekly-insights"
  | "team-invitation"
  | "password-reset";

interface Template {
  id: EmailTemplate;
  name: string;
  description: string;
  component: React.ComponentType;
}

const templates: Template[] = [
  {
    id: "welcome",
    name: "Welcome Email",
    description: "Warm greeting for new users",
    component: WelcomeEmail,
  },
  {
    id: "usage-report",
    name: "Usage Report",
    description: "Monthly usage and billing details",
    component: UsageReportEmail,
  },
  {
    id: "credits-low",
    name: "Credits Running Low",
    description: "Alert when credits are depleted",
    component: CreditsLowEmail,
  },
  {
    id: "subscription-renewal",
    name: "Subscription Renewal",
    description: "Subscription confirmation notice",
    component: SubscriptionRenewalEmail,
  },
  {
    id: "weekly-insights",
    name: "Weekly Insights",
    description: "Performance and usage analytics",
    component: WeeklyInsightsEmail,
  },
  {
    id: "team-invitation",
    name: "Team Invitation",
    description: "Invite users to join workspace",
    component: TeamInvitationEmail,
  },
  {
    id: "password-reset",
    name: "Password Reset",
    description: "Secure password recovery link",
    component: PasswordResetEmail,
  },
];

function App() {
  const [selectedTemplate, setSelectedTemplate] =
    useState<EmailTemplate>("welcome");
  const [copied, setCopied] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [naturalSize, setNaturalSize] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const [scale, setScale] = useState(1);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const previewContainerRef = useRef<HTMLDivElement>(null);
  const contentObserverRef = useRef<ResizeObserver | null>(null);

  const template = templates.find((t) => t.id === selectedTemplate)!;
  const Component = template.component;
  const rawHtml = renderToHtml(<Component />, { title: template.name });

  // Safety net: some email builder output (fixed-width tables, unconstrained
  // images) can be wider than its own content box. This just prevents an
  // inner scrollbar from appearing; the real fit is handled by scaling below.
  const responsiveGuard = `<style>
    html, body { margin: 0; }
  </style>`;
  const html = /<\/head>/i.test(rawHtml)
    ? rawHtml.replace(/<\/head>/i, `${responsiveGuard}</head>`)
    : responsiveGuard + rawHtml;

  // Emails are built at a fixed width (e.g. contentWidth="600px"), which is
  // correct for real inboxes but wider than our compact preview card. So
  // instead of clipping or forcing CSS widths (which breaks table-based
  // email markup), we measure the email's true rendered size and scale the
  // whole iframe down to fit — like a zoomed-out screenshot, nothing is cut.
  const measureFrame = () => {
    const doc = iframeRef.current?.contentWindow?.document;
    if (!doc?.documentElement) return;
    // Measure the actual content wrapper (the outermost table the email
    // renderer emits), not documentElement/body scrollHeight — the latter
    // can be inflated by a stale/detached observer or an editor-canvas
    // element that isn't part of the visible email.
    const contentEl = doc.body?.querySelector("table") ?? doc.body;
    const rect = contentEl?.getBoundingClientRect();
    const width = Math.max(rect?.width ?? 0, doc.documentElement.scrollWidth);
    const height =
      rect?.height ??
      Math.max(doc.documentElement.scrollHeight, doc.body?.scrollHeight ?? 0);
    if (width > 0 && height > 0) {
      setNaturalSize((prev) =>
        prev && prev.width === width && prev.height === height
          ? prev
          : { width, height },
      );
    }
  };

  const handleFrameLoad = () => {
    contentObserverRef.current?.disconnect();
    const doc = iframeRef.current?.contentWindow?.document;
    if (!doc?.documentElement) return;
    measureFrame();
    const observer = new ResizeObserver(() => measureFrame());
    observer.observe(doc.documentElement);
    if (doc.body) observer.observe(doc.body);
    contentObserverRef.current = observer;
  };

  useEffect(() => {
    // Disconnect the observer entirely on unmount.
    return () => contentObserverRef.current?.disconnect();
  }, []);

  const recomputeScale = () => {
    const cardWidth = cardRef.current?.clientWidth;
    if (!cardWidth || !naturalSize?.width) return;
    setScale(Math.min(cardWidth / naturalSize.width, 1));
  };

  useEffect(() => {
    recomputeScale();
  }, [naturalSize]);

  useEffect(() => {
    if (!cardRef.current) return;
    const observer = new ResizeObserver(() => recomputeScale());
    observer.observe(cardRef.current);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [naturalSize?.width]);

  const handleDownload = () => {
    downloadHtmlFile(rawHtml, `${selectedTemplate}.html`);
  };

  const handleCopy = async () => {
    await copyToClipboard(rawHtml);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSelectTemplate = (id: EmailTemplate) => {
    // naturalSize doesn't need a manual reset here anymore — the iframe's
    // `key` change below unmounts the old iframe (and its measurement)
    // outright, so there's no window where stale state can be shown.
    //
    // The scroll position of the preview pane, however, is on a different
    // element entirely and React's key-remount doesn't touch it — without
    // this it stays wherever you'd scrolled to on the previous template,
    // which is why a new template could appear to open mid-way or at the
    // bottom. Reset it instantly (not "smooth") so it's already at the top
    // before the new frame fades in, rather than visibly scrolling there.
    previewContainerRef.current?.scrollTo({ top: 0, behavior: "auto" });
    setSelectedTemplate(id);
    setMobileNavOpen(false);
  };

  return (
    <div className="app">
      {/* Mobile top bar — only visible on mobile */}
      <header className="mobile-topbar">
        <button
          className="mobile-menu-toggle"
          onClick={() => setMobileNavOpen(true)}
          aria-label="Open template menu"
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>
        <div className="mobile-topbar-title">
          <span className="mobile-topbar-eyebrow">Elements AI Kit</span>
        </div>
        <button
          className="mobile-icon-button"
          onClick={handleCopy}
          aria-label="Copy HTML"
        >
          {copied ? "✓" : "⧉"}
        </button>
      </header>

      {/* Desktop sidebar — hidden on mobile via CSS */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1>Elements AI Kit</h1>
          <p>Premium email templates</p>
        </div>

        <div className="templates-list">
          {templates.map((t) => (
            <button
              key={t.id}
              className={`template-button ${selectedTemplate === t.id ? "active" : ""}`}
              onClick={() => handleSelectTemplate(t.id)}
            >
              <div className="template-title">{t.name}</div>
              <div className="template-desc">{t.description}</div>
            </button>
          ))}
        </div>

        <div className="sidebar-footer">
          <button className="action-button primary" onClick={handleCopy}>
            {copied ? "✓ Copied!" : "Copy HTML"}
          </button>
          <button className="action-button secondary" onClick={handleDownload}>
            Download
          </button>
        </div>
      </aside>

      {/* Mobile full-screen nav overlay */}
      <div className={`mobile-nav-overlay ${mobileNavOpen ? "open" : ""}`}>
        <div className="mobile-nav-header">
          <div>
            <h1>Elements AI Kit</h1>
            <p>Premium email templates</p>
          </div>
          <button
            className="mobile-nav-close"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <div className="mobile-templates-list">
          {templates.map((t) => (
            <button
              key={t.id}
              className={`mobile-template-button ${selectedTemplate === t.id ? "active" : ""}`}
              onClick={() => handleSelectTemplate(t.id)}
            >
              <div className="mobile-template-text">
                <div className="template-title">{t.name}</div>
                <div className="template-desc">{t.description}</div>
              </div>
              <span className="mobile-template-chevron">›</span>
            </button>
          ))}
        </div>

        <div className="mobile-nav-footer">
          <button className="action-button primary" onClick={handleCopy}>
            {copied ? "✓ Copied!" : "Copy HTML"}
          </button>
          <button className="action-button secondary" onClick={handleDownload}>
            Download
          </button>
        </div>
      </div>

      <main className="main">
        <div className="preview-header">
          <div>
            <h2>{template.name}</h2>
            <p>{template.description}</p>
          </div>
        </div>

        <div className="preview-container" ref={previewContainerRef}>
          <div className="preview-card" ref={cardRef}>
            <div className="preview-toolbar">
              <span className="preview-dot dot-red" />
              <span className="preview-dot dot-amber" />
              <span className="preview-dot dot-green" />
            </div>
            <div
              className="preview-frame-wrap"
              style={{
                height: naturalSize ? naturalSize.height * scale : 400,
              }}
            >
              <iframe
                // Keying on the template forces a full unmount/remount of
                // the iframe on every switch — a brand-new element, a
                // brand-new document, a brand-new load event, every time.
                // That's what eliminates the stale-naturalSize race: there
                // is no iframe left over from the previous template for a
                // late-firing observer or missed load event to report
                // against.
                key={selectedTemplate}
                ref={iframeRef}
                srcDoc={html}
                title="Email Preview"
                className="preview-frame"
                scrolling="no"
                style={{
                  width: naturalSize?.width ?? 600,
                  height: naturalSize?.height ?? 600,
                  transform: `scale(${scale})`,
                  transformOrigin: "top left",
                  opacity: naturalSize ? 1 : 0,
                  pointerEvents: naturalSize ? "auto" : "none",
                }}
                onLoad={handleFrameLoad}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
