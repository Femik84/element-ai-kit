import { renderToHtml } from "@unlayer/react-elements";

export const exportEmailToHtml = (
  element: React.ReactElement,
  options?: {
    title?: string;
    fonts?: Array<{ url: string }>;
  },
): string => {
  return renderToHtml(element, {
    title: options?.title || "Email",
    fonts: options?.fonts,
  });
};

export const downloadHtmlFile = (html: string, filename: string): void => {
  const element = document.createElement("a");
  element.setAttribute(
    "href",
    `data:text/html;charset=utf-8,${encodeURIComponent(html)}`,
  );
  element.setAttribute("download", filename);
  element.style.display = "none";
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};

export const copyToClipboard = async (text: string): Promise<void> => {
  try {
    await navigator.clipboard.writeText(text);
  } catch (err) {
    console.error("Failed to copy to clipboard:", err);
  }
};
