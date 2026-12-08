"use client";

import useQueryParams from "@/hooks/useQueryParams";
import { Badge } from "../ui/badge";

const queryTranslate = [
  {
    query: "color",
    translate: "رنگ",
  },
  {
    query: "status",
    translate: "وضعیت",
  },
  {
    query: "min_price",
    translate: "حداقل قیمت",
  },
  {
    query: "max_price",
    translate: "حداکثر قیمت",
  },
  {
    query: "per_page",
    translate: "تعداد محصولات در هر صفحه",
  },
  {
    query: "sortby",
    translate: "مرتب سازی",
  },
];

function ActiveFilters() {
  const { allQueryParams } = useQueryParams();

  return allQueryParams.map(([key, value]) => {
    const label =
      queryTranslate.find((item) => item.query === key)?.translate ?? key;

    return (
      <Badge key={key} className="bg-amber-50 text-gray-500">
        {label}: {value}
      </Badge>
    );
  });
}

export default ActiveFilters;
