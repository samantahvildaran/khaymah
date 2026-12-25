"use client";

import { ApiResponseBrands, ApiResponseCategory } from "@/types/category";
import { Disclosure } from "@headlessui/react";
import { MinusIcon, PlusIcon } from "@heroicons/react/24/outline";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";
import useDebounce from "@/hooks/useDebounce";
import LoadingSpinner from "@/components/ui/laoding";

interface ProductFiltersProps {
  categories: ApiResponseCategory;
  brands: ApiResponseBrands;
}

export default function ProductFilters({
  categories,
  brands,
}: ProductFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);

  const [tempPriceRange, setTempPriceRange] = useState<[number, number]>([
    0, 100000000,
  ]);
  const debouncedPriceRange = useDebounce(tempPriceRange, 500);

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

  const debouncedSelectedCategories = useDebounce(selectedCategories, 500);
  const debouncedSelectedBrands = useDebounce(selectedBrands, 500);

  useEffect(() => {
    const priceParam = searchParams.get("price");
    if (priceParam) {
      const [min, max] = priceParam.split("-").map(Number);
      setTempPriceRange([min || 0, max || 100000000]);
    }

    const categoryParam = searchParams.get("category_id");
    if (categoryParam) {
      setSelectedCategories(categoryParam.split(","));
    }

    const brandParam = searchParams.get("brand_ids");
    if (brandParam) {
      setSelectedBrands(brandParam.split(","));
    }
  }, [searchParams]);

  useEffect(() => {
    setIsLoading(true);
    const params = new URLSearchParams(searchParams);

    if (
      !(debouncedPriceRange[0] === 0 && debouncedPriceRange[1] === 100000000)
    ) {
      params.set(
        "price",
        `${debouncedPriceRange[0]}-${debouncedPriceRange[1]}`,
      );
    } else {
      params.delete("price");
    }

    router.replace(`${pathname}?${params.toString()}`);
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, [debouncedPriceRange, pathname, router, searchParams]);

  useEffect(() => {
    setIsLoading(true);
    const params = new URLSearchParams(searchParams);

    if (debouncedSelectedCategories.length > 0) {
      params.set("category_id", debouncedSelectedCategories.join(","));
    } else {
      params.delete("category_id");
    }

    router.replace(`${pathname}?${params.toString()}`);
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, [debouncedSelectedCategories, pathname, router, searchParams]);

  useEffect(() => {
    setIsLoading(true);
    const params = new URLSearchParams(searchParams);

    if (debouncedSelectedBrands.length > 0) {
      params.set("brand_ids", debouncedSelectedBrands.join(","));
    } else {
      params.delete("brand_ids");
    }

    router.replace(`${pathname}?${params.toString()}`);
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, [debouncedSelectedBrands, pathname, router, searchParams]);

  const handlePriceChange = (value: number | number[]) => {
    if (Array.isArray(value)) {
      setTempPriceRange([value[0], value[1]]);
    }
  };

  const handleCheckboxFilter = (filterId: string, value: string) => {
    if (filterId === "category_id") {
      setSelectedCategories((prevSelected) => {
        if (prevSelected.includes(value)) {
          return prevSelected.filter((item) => item !== value);
        } else {
          return [...prevSelected, value];
        }
      });
    } else if (filterId === "brand_ids") {
      setSelectedBrands((prevSelected) => {
        if (prevSelected.includes(value)) {
          return prevSelected.filter((item) => item !== value);
        } else {
          return [...prevSelected, value];
        }
      });
    }
  };

  const filters = [
    {
      id: "category_id",
      name: "التصنيف",
      options:
        categories?.result.data.map((item) => ({
          value: item.id.toString(),
          label: item.title,
          checked: selectedCategories.includes(item.id.toString()),
        })) || [],
    },
    {
      id: "brand_ids",
      name: "العلامة التجارية",
      options:
        brands?.result.data.map((item) => ({
          value: item.id.toString(),
          label: item.name,
          checked: selectedBrands.includes(item.id.toString()),
        })) || [],
    },
  ];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("ar-EG").format(price) + " تومان";
  };

  return (
    <>
      {isLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
          <LoadingSpinner />
        </div>
      )}

      <form className="hidden lg:block sticky top-0" dir="rtl">
        {filters.map((section) => (
          <Disclosure
            key={section.id}
            as="div"
            className="border-b border-gray-200 py-6"
          >
            {({ open }) => (
              <>
                <h3 className="-my-3 flow-root">
                  <Disclosure.Button className="flex w-full items-center justify-between bg-white py-3 text-sm text-gray-400 hover:text-gray-500">
                    <span className="font-medium text-gray-900">
                      {section.name}
                    </span>
                    <span className="mr-6 flex items-center">
                      {open ? (
                        <MinusIcon className="h-5 w-5" />
                      ) : (
                        <PlusIcon className="h-5 w-5" />
                      )}
                    </span>
                  </Disclosure.Button>
                </h3>

                <Disclosure.Panel className="pt-6">
                  <div className="space-y-4">
                    {section.options.map((option, optionIdx) => (
                      <div key={option.value} className="flex items-center">
                        <input
                          id={`filter-${section.id}-${optionIdx}`}
                          name={`${section.id}[]`}
                          value={option.value}
                          type="checkbox"
                          checked={option.checked}
                          onChange={() =>
                            handleCheckboxFilter(section.id, option.value)
                          }
                          className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <label
                          htmlFor={`filter-${section.id}-${optionIdx}`}
                          className="mr-3 text-sm text-gray-600"
                        >
                          {option.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </Disclosure.Panel>
              </>
            )}
          </Disclosure>
        ))}

        <Disclosure as="div" className="border-b border-gray-200 py-6">
          {({ open }) => (
            <>
              <h3 className="-my-3 flow-root">
                <Disclosure.Button className="flex w-full items-center justify-between bg-white py-3 text-sm text-gray-400 hover:text-gray-500">
                  <span className="font-medium text-gray-900">نطاق السعر</span>
                  <span className="mr-6 flex items-center">
                    {open ? (
                      <MinusIcon className="h-5 w-5" />
                    ) : (
                      <PlusIcon className="h-5 w-5" />
                    )}
                  </span>
                </Disclosure.Button>
              </h3>

              <Disclosure.Panel className="pt-6">
                <div className="space-y-4 px-2">
                  <Slider
                    range
                    min={0}
                    max={100000000}
                    step={10000}
                    value={tempPriceRange}
                    onChange={handlePriceChange}
                    trackStyle={[{ backgroundColor: "#4f46e5" }]}
                    handleStyle={[
                      { backgroundColor: "#4f46e5", borderColor: "#4f46e5" },
                      { backgroundColor: "#4f46e5", borderColor: "#4f46e5" },
                    ]}
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>{formatPrice(tempPriceRange[1])}</span>
                    <span>{formatPrice(tempPriceRange[0])}</span>
                  </div>
                </div>
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
      </form>
    </>
  );
}
