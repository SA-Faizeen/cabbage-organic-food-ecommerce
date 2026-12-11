import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Inter,
  Nunito,
  Playfair_Display,
  Rubik,
  Nunito_Sans,
  Poppins,
} from "next/font/google";
import { cn } from "@/lib/utils";

const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const rubik = Rubik({ variable: "--font-rubik", subsets: ["latin"] });
const poppins = Poppins({
  variable: "--font-poppins",
  weight: "400",
  subsets: ["latin"],
});
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});
const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Cabbage - Organic Food Store",
  tags: ["cabbage", "organic food", "ecommerce", "organic"],
  description: "Organic food e-commerce store",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        inter.variable,
        nunito.variable,
        nunitoSans.variable,
        playfair.variable,
        rubik.variable,
        poppins.variable,
        "font-sans",
      )}
    >
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
