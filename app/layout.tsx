import type { Metadata } from "next";
import ClientProviders from "@/lib/client-providers";
import { PropsWithChildren } from "react";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "GitHub Issues Browser - React Repository",
  description: "Browse and search issues from the React GitHub repository",
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <body>
        <Header />
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
