import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const firaCode = Fira_Code({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Gokul Karthikeyan - AI Chatbot Developer & System Administrator",
  description: "Portfolio of Gokul Karthikeyan, showcasing expertise in AI Chatbot Development, System Administration, Cloud Solutions, and Modern Web Applications.",
  openGraph: {
    title: "Gokul Karthikeyan - Portfolio",
    description: "Building AI Chatbots, Intelligent AI Agents, Cloud Solutions, IT Infrastructure, and Modern Web Applications.",
    url: "https://gokulkarthikeyan.com", // Placeholder, will update later if domain known
    siteName: "Gokul Karthikeyan",
    images: [
      {
        url: "/og-image.jpg", // Placeholder
        width: 1200,
        height: 630,
        alt: "Gokul Karthikeyan - Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className={`${inter.variable} ${firaCode.variable} font-sans antialiased min-h-screen selection:bg-primary selection:text-primary-foreground`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
