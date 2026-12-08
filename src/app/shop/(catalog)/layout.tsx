import type { Metadata } from "next";
import Container from "@/components/layout/container";
import ShopTools from "@/components/shop/shopTools";
import FilterProducts from "@/components/shop/filter";
import ActiveFilters from "@/components/shop/activeFilters";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "e-commerce | Styleup",
  description:
    "Styleup` is an e-commerce platform that offers a wide range of fashion products. With a user-friendly interface and secure payment options, Styleland makes online shopping easy and convenient for everyone.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <section className="my-10">
        <Container>
          <h1 className="text-center py-8 bg-gray-800 rounded-2xl text-white font-kaghaz text-5xl">
            فروشگاه
          </h1>
        </Container>
      </section>
      <section className="mb-10">
        <Container className="grid lg:grid-cols-4 gap-4">
          {/* filter box */}
          <div className="col-span-1 hidden lg:block">
            <div className="w-full flex items-center flex-wrap gap-1 lg:gap-2 my-2">
              <Suspense fallback={<p>در حال بارگذاری...</p>}>
                <ActiveFilters />
              </Suspense>
            </div>
            <Suspense fallback={<p>در حال بارگذاری...</p>}>
              <FilterProducts />
            </Suspense>
          </div>
          <div className="space-y-2 col-span-3">
            <ShopTools />
            <div>{children}</div>
          </div>
        </Container>
      </section>
    </>
  );
}
