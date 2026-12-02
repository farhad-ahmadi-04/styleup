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
  { En: "style-sets", Fa: "ست استایل", url: "/shop/category/style-sets" },
  { En: "accessories", Fa: "اکسسوری", url: "/shop/category/accessories" },
  {
    En: "hoodies-sweatshirts",
    Fa: "هودی و سویشرت",
    url: "/shop/category/hoodies-sweatshirts",
  },
  { En: "knitwear", Fa: "بافت", url: "/shop/category/knitwear" },
  { En: "shirts", Fa: "پیراهن", url: "/shop/category/shirts" },
  { En: "shoes", Fa: "کفش", url: "/shop/category/shoes" },
  { En: "t-shirts", Fa: "دورس تیشرت", url: "/shop/category/t-shirts" },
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
