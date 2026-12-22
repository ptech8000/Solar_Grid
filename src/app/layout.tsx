import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SunGrid NG | Multi-Brand Nigerian Solar Advisor & 3D Showroom",
  description:
    "Unbiased Nigerian solar sizing, chemistry-aware LiFePO4 vs Tubular runtime calculator, and daylight 3D hardware showroom comparing P-TECH AgbaraBox, itel Energy, Felicity Solar, SMS, Luminous, Prag, Growatt & EcoFlow.",
};

export const viewport: Viewport = {
  themeColor: "#F6F5F0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-sunlit-canvas min-h-screen text-stone-900 antialiased selection:bg-emerald-700 selection:text-white">
        {children}
      </body>
    </html>
  );
}
