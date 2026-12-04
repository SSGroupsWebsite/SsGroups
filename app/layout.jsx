import { Playfair_Display, Poppins } from "next/font/google";
import { getContent } from "@/lib/server/content";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

export async function generateMetadata() {
  const s = await getContent("settings");
  return {
    // Set NEXT_PUBLIC_SITE_URL to the live domain (not a secret) for correct share previews.
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
    title: { default: s.seoTitle, template: `%s | ${s.companyName}` },
    description: s.seoDescription,
    openGraph: {
      title: s.seoTitle,
      description: s.seoDescription,
      type: "website",
      images: s.shareImage ? [s.shareImage] : [],
    },
  };
}

export const viewport = {
  themeColor: "#040c1f",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
