"use client"; // usePathname is a client-side hook

import { Fragment } from "react";
import { usePathname } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

/**
 * Maps each URL segment (En) to its Persian label (Fa) and link (url).
 * To support a new category, just add one entry here.
 */
const PATHNAME = [
  { En: "shop", Fa: "فروشگاه", url: "/shop" },
  { En: "style-sets_8", Fa: "ست استایل", url: "/shop/category/style-sets_8" },
  { En: "accessories_3", Fa: "اکسسوری", url: "/shop/category/accessories_3" },
  {
    En: "hoodies-sweatshirts_12",
    Fa: "هودی و سویشرت",
    url: "/shop/category/hoodies-sweatshirts_12",
  },
  { En: "knitwear_11", Fa: "بافت", url: "/shop/category/knitwear_11" },
  { En: "shirts_9", Fa: "پیراهن", url: "/shop/category/shirts_9" },
  { En: "shoes_2", Fa: "کفش", url: "/shop/category/shoes_2" },
  { En: "t-shirts_10", Fa: "دورس تیشرت", url: "/shop/category/t-shirts_10" },
];

/**
 * with pathname create path of user to be able to change the page faster
 * @returns react node element
 */
function BreadcrumbRoad() {
  // Current URL path
  const pathName = usePathname();

  // Split the path into segments and drop the ones we don't want to show
  // This is derived from pathName, so it updates automatically on every
  // route change
  const path = pathName
    .split("/")
    .filter((segment) => segment !== "" && segment !== "category");

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {/* The first item is always "Home" */}
        <BreadcrumbItem>
          <BreadcrumbLink href="/">خانه</BreadcrumbLink>
        </BreadcrumbItem>

        {path.map((item, index) => {
          // The last segment is the page the user is currently on
          const isLast = index === path.length - 1;

          // Look up the Persian label and link for this segment
          const found = PATHNAME.find((i) => i.En === item);

          // Skip segments with no mapping (e.g. a new, untranslated category)
          if (!found) return null;

          return (
            <Fragment key={item}>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                {isLast ? (
                  // Current page: plain text, not a link
                  <BreadcrumbPage>{found.Fa}</BreadcrumbPage>
                ) : (
                  // Previous pages: clickable links
                  <BreadcrumbLink href={found.url}>{found.Fa}</BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

export default BreadcrumbRoad;
