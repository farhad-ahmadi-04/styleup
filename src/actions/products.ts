import { supabase } from "@/lib/supabase/supabase";
import { ProductFilters } from "@/types/types";

/**
 * Retrieves a paginated, filtered, and sorted list of products.
 *
 * @param page - Zero-based page index used to calculate the result range.
 * @param perPage - Number of products to return per page.
 * @param order - Optional sorting configuration containing the column name and ascending direction.
 * @param filters - Optional product filters for status, discount, price range, and color.
 * @param categorySlug - Optional category slug used to restrict products to a category.
 * @returns A paginated result containing the matching products and the exact total count.
 */
export async function getProducts({
  page = 0,
  perPage = 12,
  order,
  filters,
  categorySlug,
}: {
  page?: number;
  perPage?: number;
  categorySlug?: string;
  order?: { sortby: string; value: boolean };
  filters?: ProductFilters;
}) {
  const from = page * perPage;
  const to = from + perPage - 1;

  let query = supabase
    .from("products")
    .select(
      "*, categories!inner (*), product_images (*), product_variants (*)",
      { count: "exact" },
    )
    .order(order?.sortby || "created_at", { ascending: order?.value ?? false })
    .order("id", { ascending: true });

  if (categorySlug) query = query.eq("categories.slug", categorySlug);

  if (filters?.status?.length) {
    const activeValues = filters.status.map((v) => v === "active");
    if (activeValues.length === 1)
      query = query.eq("is_active", activeValues[0]);
  }
  if (filters?.discount) query = query.eq("discount_active", true);
  if (filters?.minPrice !== undefined)
    query = query.gte("final_price", filters.minPrice);
  if (filters?.maxPrice !== undefined)
    query = query.lte("final_price", filters.maxPrice);

  if (filters?.color?.length) {
    const { data: matchingVariants, error: variantError } = await supabase
      .from("product_variants")
      .select("product_id")
      .in("color", filters.color);
    if (variantError) throw new Error(variantError.message);

    const productIds = [
      ...new Set((matchingVariants ?? []).map((v) => v.product_id)),
    ];
    if (productIds.length === 0) return { products: [], count: 0 };
    query = query.in("id", productIds);
  }

  const { data, error, count } = await query.range(from, to);
  if (error) throw new Error(error.message);

  return { products: data ?? [], count: count ?? 0 };
}

// get product by id
export async function getProductById(id: number) {
  const { data, error } = await supabase
    .from("products")
    .select(
      `* ,
      product_variants (*),
      product_images(*)`,
    )
    .eq("id", id)
    .single();

  if (error) throw new Error(error.message);
  return data;
}

// get related products by category id
export async function getRelatedProducts(
  categoryId: number | null,
  productId: number,
) {
  if (categoryId === null) return [];

  const { data, error } = await supabase
    .from("products")
    .select("*, categories (*), product_images (*), product_variants (*)")
    .eq("category_id", categoryId)
    .neq("id", productId)
    .limit(4);

  if (error) throw new Error(error.message);
  return data ?? [];
}

// get newest products
export async function getDiscountProducts() {
  try {
    const { data: discountProducts, error } = await supabase
      .from("products")
      .select("*, categories(*), product_images(*), product_variants(*)")
      .neq("discount_percent", 0);

    if (error) throw new Error(error.message);
    return discountProducts;
  } catch (error) {
    throw new Error(error as string);
  }
}

// get newest products
export async function getNewestProducts() {
  try {
    const { data: newProducts, error } = await supabase
      .from("products")
      .select("*, categories(*), product_images(*), product_variants(*)")
      .eq("is_new", true)
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    return newProducts;
  } catch (error) {
    throw new Error(error as string);
  }
}
