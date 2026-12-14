import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "fde-roadmap",
  description: "FDE Roadmap — Apple-inspired design",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
