import ProductList from "@/components/shop/productList";
import { Suspense } from "react";

async function CategoryPage({
  params,
}: {
  params: Promise<{ categorySlug: string }>;
}) {
  const categorySlug = (await params).categorySlug;

  return (
    <Suspense fallback={<p>در حال بارگذاری...</p>}>
      <ProductList categorySlug={categorySlug} />
    </Suspense>
  );
}

export default CategoryPage;
