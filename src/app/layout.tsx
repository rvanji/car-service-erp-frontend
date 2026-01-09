import type { Metadata } from "next";
import { Inter } from "next/font/google";
import MuiThemeProvider from "@/providers/ThemeProvider";
import Layout from "@/components/layout/Layout";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Car Service ERP",
  description: "Complete car service management system",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <MuiThemeProvider>
          <Layout>{children}</Layout>
        </MuiThemeProvider>
      </body>
    </html>
  );
}
