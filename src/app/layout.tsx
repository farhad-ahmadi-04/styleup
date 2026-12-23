import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/app/globals.css";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { ToastContainer } from "react-toastify";
import { AuthProvider } from "@/components/auth/authProvider";

export const vazir = localFont({
  src: [
    {
      path: "/font/vazir/Vazir-Bold.woff2",
      weight: "700",
    },
    {
      path: "/font/vazir/Vazir-Thin.woff2",
      weight: "100",
    },
    {
      path: "/font/vazir/Vazir-Light.woff2",
      weight: "300",
    },
    {
      path: "/font/vazir/Vazir-Medium.woff2",
      weight: "500",
    },
    {
      path: "/font/vazir/Vazir.woff2",
      weight: "400",
    },
  ],
  variable: "--font-vazir",
});

export const kaghaz = localFont({
  src: "/font/kaghaz/KAGHAZ 1.ttf",
  variable: "--font-kaghaz",
});

export const metadata: Metadata = {
  title: "e-commerce | Styleup",
  description:
    "Styleup` is an e-commerce platform that offers a wide range of fashion products. With a user-friendly interface and secure payment options, Styleland makes online shopping easy and convenient for everyone.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body
        className={`${vazir.variable} ${kaghaz.variable} min-h-lvh flex flex-col antialiased bg-gradient-to-b from-primary/10 via-primary/5 to-transparent`}
      >
        <Header />
        <main className="flex-1">
          <AuthProvider>{children}</AuthProvider>
        </main>
        <Footer />
        <ToastContainer position="bottom-right" />
      </body>
    </html>
  );
}
