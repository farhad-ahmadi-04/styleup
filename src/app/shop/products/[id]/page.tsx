import { getProductById, getRelatedProducts } from "@/actions/products";
import Container from "@/components/layout/container";
import ProductInteraction from "@/components/product/productInteraction";
import ProductCard from "@/components/shop/productCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Suspense } from "react";
import {
  MessageCircle,
  PackageCheck,
  Palette,
  Ruler,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  // todo: get product from db
  const data = await getProductById(Number((await params).id));
  return {
    title: data.name,
    description: data.description,
  };
};

async function ProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ color: string; size: string }>;
}) {
  const [{ id }, { color, size }] = await Promise.all([params, searchParams]);
  const data = await getProductById(Number(id));
  const relatedProducts = await getRelatedProducts(data.category_id, data.id);

  const selectedColor = color || data.product_variants[0].color;
  const selectedSize = size || data.product_variants[0].size;
  const selectedImage =
    data.product_images.find((image) => image.color === selectedColor)?.url ||
    data.product_images[0].url;

  return (
    <section>
      <Container>
        <div className="mt-8 flex flex-col gap-6 md:mt-12 md:flex-row lg:gap-12">
          {/* image */}

          <div className="flex w-full flex-col gap-3 md:flex-row lg:w-7/12">
            {data.product_images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto md:w-20 md:flex-col md:overflow-x-visible md:overflow-y-auto">
                {data.product_images
                  .filter((image) => image.url !== selectedImage)
                  .map((image, index) => (
                    <div
                      key={`${image.url}-${index}`}
                      className="relative aspect-square h-20 w-20 shrink-0 overflow-hidden rounded-md border bg-gray-50"
                    >
                      <Image
                        src={image.url}
                        alt={`${data.name} - تصویر ${index + 2}`}
                        fill
                        sizes="80px"
                        className=""
                      />
                    </div>
                  ))}
              </div>
            )}
            <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-gray-50 md:flex-1">
              <Image
                src={selectedImage}
                alt={data.name}
                fill
                // sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 600px"
                className=""
                priority
              />
            </div>
          </div>

          {/* details */}
          <div className="flex w-full flex-col gap-4 lg:w-7/12">
            <h1 className="text-2xl font-medium">{data.name}</h1>
            <p className="text-gray-500">{data.description}</p>
            <h2 className="text-2xl font-medium">
              {data.final_price.toLocaleString("fa-IR")}
            </h2>
            {/* interaction */}
            <Suspense fallback={<p>در حال بارگذاری...</p>}>
              <ProductInteraction
                product={data}
                selectedColor={selectedColor}
                selectedSize={selectedSize}
              />
            </Suspense>
            {/* CARD INFO */}
            <div className="flex items-center gap-2 mt-4">
              <Image
                src="/client/klarna.png"
                alt="klarna"
                width={50}
                height={25}
                className="rounded-md"
              />
              <Image
                src="/client/cards.png"
                alt="cards"
                width={50}
                height={25}
                className="rounded-md"
              />
              <Image
                src="/client/stripe.png"
                alt="stripe"
                width={50}
                height={25}
                className="rounded-md"
              />
            </div>
            <p className="text-gray-500 text-xs">
              با کلیک روی پرداخت، با{" "}
              <span className="underline hover:text-black">شرایط و ضوابط</span>{" "}
              و{" "}
              <span className="underline hover:text-black">
                سیاست حفظ حریم خصوصی
              </span>
              موافقت می‌کنید. به ما اجازه می‌دهید مبلغ کل نمایش‌داده‌شده را از
              روش پرداخت انتخابی شما دریافت کنیم. همه فروش‌ها مشمول سیاست مرجوعی
              و <span className="underline hover:text-black">بازپرداخت</span>
              ما هستند.
            </p>
          </div>
        </div>

        <nav
          aria-label="بخش‌های اطلاعات محصول"
          className="sticky top-18 md:top-35 z-20 mt-10 flex gap-2 overflow-x-auto border-y bg-background/95 py-3 px-4 rounded-2xl backdrop-blur"
        >
          <Link
            href="#features"
            className="shrink-0 rounded-full border px-4 py-2 text-sm transition-colors hover:bg-muted"
          >
            ویژگی‌ها
          </Link>
          <Link
            href="#description"
            className="shrink-0 rounded-full border px-4 py-2 text-sm transition-colors hover:bg-muted"
          >
            توضیحات
          </Link>
          <Link
            href="#reviews"
            className="shrink-0 rounded-full border px-4 py-2 text-sm transition-colors hover:bg-muted"
          >
            نظرات
          </Link>
        </nav>

        <div className="grid gap-8 py-8 md:py-12">
          <section id="features" className="scroll-mt-24">
            <div className="mb-5 flex items-center gap-2">
              <Sparkles className="size-5 text-amber-500" />
              <h2 className="font-kaghaz text-2xl md:text-3xl">
                ویژگی‌های محصول
              </h2>
            </div>
            <Card className="gap-0 py-0">
              <CardContent className="grid divide-y px-5 sm:grid-cols-2 sm:divide-y-0 sm:gap-x-8">
                <div className="flex items-center gap-3 border-b py-4">
                  <Palette className="size-5 shrink-0 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    رنگ‌بندی
                  </span>
                  <span className="mr-auto text-sm font-medium">
                    {[
                      ...new Set(
                        data.product_variants.map((variant) => variant.color),
                      ),
                    ].join("، ") || "ثبت نشده"}
                  </span>
                </div>
                <div className="flex items-center gap-3 border-b py-4">
                  <Ruler className="size-5 shrink-0 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    سایزبندی
                  </span>
                  <span className="mr-auto text-sm font-medium">
                    {[
                      ...new Set(
                        data.product_variants.map((variant) => variant.size),
                      ),
                    ].join("، ") || "ثبت نشده"}
                  </span>
                </div>
                <div className="flex items-center gap-3 py-4">
                  <PackageCheck className="size-5 shrink-0 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    وضعیت موجودی
                  </span>
                  <span
                    className={`mr-auto text-sm font-medium ${
                      data.product_variants.some((variant) => variant.stock > 0)
                        ? "text-emerald-600"
                        : "text-muted-foreground"
                    }`}
                  >
                    {data.product_variants.some((variant) => variant.stock > 0)
                      ? "موجود"
                      : "ناموجود"}
                  </span>
                </div>
                {data.discount_active && data.discount_percent ? (
                  <div className="flex items-center gap-3 py-4">
                    <Sparkles className="size-5 shrink-0 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">تخفیف</span>
                    <span className="mr-auto text-sm font-medium">
                      {data.discount_percent.toLocaleString("fa-IR")}٪
                    </span>
                  </div>
                ) : null}
              </CardContent>
            </Card>
          </section>

          <section id="description" className="scroll-mt-24">
            <div className="mb-5">
              <h2 className="font-kaghaz text-2xl md:text-3xl">
                توضیحات محصول
              </h2>
            </div>
            <Card>
              <CardContent>
                <p className="whitespace-pre-line text-sm leading-8 text-muted-foreground">
                  {data.description || "توضیحی برای این محصول ثبت نشده است."}
                </p>
              </CardContent>
            </Card>
          </section>

          <section id="reviews" className="scroll-mt-24">
            <div className="mb-5 flex items-center gap-2">
              <MessageCircle className="size-5 text-amber-500" />
              <h2 className="font-kaghaz text-2xl md:text-3xl">
                نظرات کاربران
              </h2>
            </div>
            <Card>
              <CardHeader className="items-center text-center">
                <CardTitle className="text-base">
                  هنوز نظری برای این محصول ثبت نشده است.
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  دیدگاه‌های ثبت‌شده درباره محصول در این بخش نمایش داده می‌شوند.
                </p>
              </CardHeader>
            </Card>
          </section>
        </div>

        <section className="pb-12 md:pb-16">
          <div className="mb-5 flex items-center gap-2">
            <Sparkles className="size-5 text-amber-500" />
            <h2 className="font-kaghaz text-2xl md:text-3xl">محصولات مرتبط</h2>
          </div>
          {relatedProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-8 text-center text-sm text-muted-foreground">
                در حال حاضر محصول مرتبطی برای نمایش وجود ندارد.
              </CardContent>
            </Card>
          )}
        </section>
      </Container>
    </section>
  );
}

export default ProductPage;
