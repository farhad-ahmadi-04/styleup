"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import InfiniteScroll from "react-infinite-scroll-component";
import ProductCard from "@/components/shop/productCard";
import { getProducts } from "@/actions/products";
import ProductsListSkeleton from "./productsListSkeleton";
import { ProductWithRelations } from "@/types/types";

// Maps URL sort values to the database field and ascending/descending direction.
const SORT_MAP: Record<string, { sortby: string; value: boolean }> = {
  newest: { sortby: "created_at", value: false },
  oldest: { sortby: "created_at", value: true },
  asc: { sortby: "final_price", value: true },
  desc: { sortby: "final_price", value: false },
};

/**
 * Displays a paginated, filterable product list for an optional category.
 * @param categorySlug - Optional category slug used to limit the products.
 */
function ProductList({ categorySlug }: { categorySlug?: string }) {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<ProductWithRelations[]>([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  // pageRef tracks the next page to request; requestId prevents stale requests
  // from updating state after a newer filter or category request starts.
  const pageRef = useRef(0);
  const requestId = useRef(0);

  /**
   * Requests one page of products and applies URL-based filters and sorting.
   * When reset is true, replaces the existing list; otherwise, appends results.
   */
  const fetchPage = useCallback(
    async (page: number, reset: boolean) => {
      const id = ++requestId.current;

      // Read pagination and sorting options from the query string.
      const perPage = Number(searchParams.get("per_page")) || 12;
      const order =
        SORT_MAP[searchParams.get("sortby") ?? ""] ?? SORT_MAP.newest;

      // Read and validate optional price limits.
      const minPrice = searchParams.get("min_price");
      const maxPrice = searchParams.get("max_price");

      // Convert comma-separated URL values into arrays and normalize the status filter.
      const status = searchParams.get("status")?.split(",").filter(Boolean);

      const filters = {
        category: searchParams.get("category")?.split(",").filter(Boolean),
        color: searchParams.get("color")?.split(",").filter(Boolean),
        status: status?.length === 1 ? status : undefined,
        discount: searchParams.get("discount") === "true",
        minPrice:
          minPrice && Number.isFinite(Number(minPrice))
            ? Number(minPrice)
            : undefined,
        maxPrice:
          maxPrice && Number.isFinite(Number(maxPrice))
            ? Number(maxPrice)
            : undefined,
      };

      try {
        // Fetch the requested page using the current sort, filters, and category.
        const { products: newProducts, count } = await getProducts({
          page,
          perPage,
          order,
          filters,
          categorySlug,
        });

        // Ignore this response if a newer request has already superseded it.
        if (id !== requestId.current) return;

        // Replace results for a filter reset or append for infinite scrolling.
        setProducts((prev) =>
          reset ? newProducts : [...prev, ...newProducts],
        );
        setTotal(count);
        pageRef.current = page + 1;
        setError("");
      } catch (e) {
        // Only show an error for the most recent request.
        if (id === requestId.current) setError((e as Error).message);
      } finally {
        // Finish the loading state only when this is still the active request.
        if (id === requestId.current) setIsLoading(false);
      }
    },
    [searchParams, categorySlug],
  );

  // Reset pagination and fetch the first page whenever filters or category change.
  useEffect(() => {
    setIsLoading(true);
    pageRef.current = 0;
    fetchPage(0, true);
  }, [fetchPage]);

  /** Loads the next page while preserving the products already displayed. */
  const handleLoadMore = () => fetchPage(pageRef.current, false);

  // Initial loading and error states take precedence over the product grid.
  if (isLoading) return <ProductsListSkeleton />;
  if (error)
    return (
      <p className="w-full text-center text-gray-50 py-4 bg-red-500 rounded-2xl">
        {error}
      </p>
    );
  if (products.length === 0)
    return (
      <p className="w-full text-center text-gray-50 py-4 bg-amber-500 rounded-2xl">
        محصولی یافت نشد
      </p>
    );

  // Render products in a responsive grid and load more as the user scrolls.
  return (
    <InfiniteScroll
      dataLength={products.length}
      next={handleLoadMore}
      hasMore={products.length < total}
      loader={<ProductsListSkeleton count={2} />}
      // endMessage={<p className="text-center py-4">محصول دیگری وجود ندارد.</p>}
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2 lg:gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </InfiniteScroll>
  );
}

export default ProductList;
