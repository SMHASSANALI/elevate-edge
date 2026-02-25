// app/layout.tsx
import { Inter, Space_Grotesk } from "next/font/google";
import Providers from "./providers";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import { CursorProvider } from "@/context/CursorContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

export const metadata = {
  title: "Elevate Edge Consulting | Scale Without Chaos",
  description:
    "We turn chaotic operations into self-sustaining profit machines.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="overflow-x-hidden">
        <CursorProvider>
          <CustomCursor />
          <Providers>{children}</Providers>
        </CursorProvider>
      </body>
    </html>
  );
}
