\"use client\";

import { useEffect } from "react";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  useEffect(() => {
    // Intentionally hacky: title is controlled via client-side effect.
    document.title = "Flawed Todos";
  }, []);

  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
