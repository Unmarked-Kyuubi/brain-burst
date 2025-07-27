// import { Geist, Geist_Mono } from "next/font/google";
import "../styles/globals.css";
import {Poppins, Inter, Permanent_Marker} from "next/font/google"

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });
const headingFont = Poppins({
  variable: "--heading-font",
  weight: '700',
  subsets: ["latin"],
});

const bodyFont = Inter({
  variable: "--body-font",
  weight: '500',
  subsets: ["latin"],
});

const heroFont = Permanent_Marker({
  variable: "--hero-font",
  weight: '400',
  subsets: ["latin"],
});

export const metadata = {
  title: "Brain Burst",
  description: "A web development quiz for studnets",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${headingFont.variable} ${bodyFont.variable} ${heroFont.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
