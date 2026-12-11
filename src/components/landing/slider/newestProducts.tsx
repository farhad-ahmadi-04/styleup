"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import Container from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { getNewestProducts } from "@/actions/products";
import ProductCard from "@/components/shop/productCard";
import { useEffect, useRef, useState } from "react";
import "swiper/css/navigation";
import { ArrowLeftCircle, ArrowRightCircle, Sparkles } from "lucide-react";
import { Swiper as SwiperType } from "swiper/types";
import ProductsSliderSkeleton from "@/components/landing/slider/productsSliderSkeleton";
import { ProductWithRelations } from "@/types/types";

function NewestProductsSlider() {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [products, setProducts] = useState<ProductWithRelations[]>([]);
  const swiperRef = useRef<SwiperType | null>(null);

  useEffect(() => {
    async function NewestProducts() {
      try {
        const data = await getNewestProducts();

        setProducts(data);
      } catch (error) {
        setError((error as Error).message);
      } finally {
        setIsLoading(false);
      }
    }

    NewestProducts();
  }, []);

  if (isLoading)
    return (
      <section className="my-10 lg:my-20">
        <Container>
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="text-amber-500" />
                <h3 className="font-kaghaz text-2xl lg:text-4xl">
                  محصولات <span className="text-purple-500">تازه </span>
                </h3>
              </div>
              <Link href="/shop">
                <Button className="cursor-pointer">مشاهده همه</Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-4 xl:grid-cols-6">
              <ProductsSliderSkeleton />
            </div>
          </div>
        </Container>
      </section>
    );

  if (error)
    return (
      <section className="my-10 lg:my-20">
        <Container>
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="text-amber-500" />
                <h3 className="font-kaghaz text-2xl lg:text-4xl">
                  محصولات <span className="text-purple-500">تازه </span>
                </h3>
              </div>
              <Link href="/shop">
                <Button className="cursor-pointer">مشاهده همه</Button>
              </Link>
            </div>
            <p className="text-sm text-center text-red-500 bg-gray-500/9 py-5 rounded-2xl">
              مشکلی به وجود آمده لطفا اینترنت خود را چک کنید
            </p>
          </div>
        </Container>
      </section>
    );

  if (products.length !== 0)
    return (
      <section className="my-10 lg:my-20 overflow-x-hidden">
        <Container>
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="text-amber-500" />
                <h3 className="font-kaghaz text-2xl lg:text-4xl">
                  {" "}
                  محصولات <span className="text-purple-500">تازه </span>
                </h3>
              </div>
              <Link href="/shop">
                <Button className="cursor-pointer">مشاهده همه</Button>
              </Link>
            </div>
            <div className="relative flex items-center justify-between gap-2 group">
              <Swiper
                slidesPerView={5.5}
                spaceBetween={30}
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                }}
                className="mySwiper"
                breakpoints={{
                  "0": {
                    slidesPerView: 2,
                    spaceBetween: 8,
                    navigation: false,
                  },
                  "768": {
                    slidesPerView: 4,
                    spaceBetween: 10,
                  },
                  "1280": {
                    slidesPerView: 6,
                    spaceBetween: 10,
                  },
                }}
              >
                {products.map((product) => (
                  <SwiperSlide key={product.id}>
                    <ProductCard product={product} />
                  </SwiperSlide>
                ))}
              </Swiper>
              <div className="flex shrink-0 flex-col gap-2">
                <button
                  type="button"
                  aria-label="محصول قبلی"
                  onClick={() => swiperRef.current?.slidePrev()}
                  className="z-10 cursor-pointer absolute right-1 hidden lg:block text-amber-500 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-10 group-hover:translate-x-0"
                >
                  <ArrowRightCircle className="w-8 h-8" />
                </button>
                <button
                  type="button"
                  aria-label="محصول بعدی"
                  onClick={() => swiperRef.current?.slideNext()}
                  className=" z-10 absolute left-1 cursor-pointer hidden lg:block text-amber-500 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-10 group-hover:translate-x-0"
                >
                  <ArrowLeftCircle className="w-8 h-8" />
                </button>
              </div>
              <div className="from-background z-10 pointer-events-none absolute inset-y-0 left-0 w-2/12 bg-gradient-to-r" />
              <div className="from-background to-background/5 z-10 pointer-events-none absolute inset-y-0 right-full w-2/12 bg-gradient-to-l" />{" "}
            </div>
          </div>
        </Container>
      </section>
    );
}

export default NewestProductsSlider;
