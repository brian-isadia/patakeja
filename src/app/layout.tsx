import type { Metadata, Viewport } from "next";
import { Fraunces, Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PataKeja | Find Vacant Houses for Rent in Kenya",
  description:
    "Find vacant houses for rent in Kenya on PataKeja. Browse bedsitters, 1-bedrooms & apartments with real room photos, clear KES rent, and zero broker fees.",
};

export const viewport: Viewport = {
  themeColor: "#11271f",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${fraunces.variable} js h-full antialiased`}
    >
      <body className="min-h-full bg-paper font-sans text-forest">
        {children}
      </body>
    </html>
  );
}
