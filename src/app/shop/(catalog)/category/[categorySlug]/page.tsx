import ProductList from "@/components/shop/productList";

async function CategoryPage({
  params,
}: {
  params: Promise<{ categorySlug: string }>;
}) {
  const categorySlug = (await params).categorySlug;

  return <ProductList categorySlug={categorySlug} />;
}

export default CategoryPage;
