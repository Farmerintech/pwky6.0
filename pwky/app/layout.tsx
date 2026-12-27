import "./globals.css";
import { Figtree } from "next/font/google";
const font = Figtree({ subsets: ["latin"], variable: "--font" });
export const metadata = {
  title: "PWKY 6.0 live scores",
  description: "Play With Kwara Youths 6.0: scores, tables and line-ups",
  icons: { icon: "/icon.svg" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={font.variable}><body>{children}</body></html>;
}
