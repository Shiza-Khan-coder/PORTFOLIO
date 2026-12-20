import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/fraunces/wght-italic.css";
import "./globals.css";

export const metadata = {
  title: "Shiza Khan — Full-Stack Developer",
  description:
    "Full-Stack Developer building complete web applications with Next.js, React, Node.js, Express and MongoDB.",
  icons: {
    icon: "/sk-logo.png",
  },
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#f6f3fb" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="js">
      <body>{children}</body>
    </html>
  );
}
