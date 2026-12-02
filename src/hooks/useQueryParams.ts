import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function useQueryParams() {
  const searchparams = useSearchParams();
  const [allQueryParams, setAllQueryParams] = useState(
    Array.from(searchparams),
  );
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setAllQueryParams(Array.from(searchparams));
  }, [searchparams]);

  const getQueryParamByKey = (key: string) => {
    return searchparams.get(key) || "";
  };

  const setQueryParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchparams);
    params.set(key, value.toString());
    router.push(`${pathname}/?${params}`, { scroll: false });
  };

  const removeQueryParamByKey = (key: string) => {
    const params = new URLSearchParams(searchparams);
    params.delete(key);
    router.push(`${pathname}/?${params}`, { scroll: false });
  };

  return {
    allQueryParams,
    getQueryParamByKey,
    setQueryParam,
    removeQueryParamByKey,
  };
}
