"use client";

import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { Menu, Transition } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";

const sortOptions = [
  { name: "الأكثر شعبية", value: "popular" },
  { name: "الأحدث", value: "latest" },
  { name: "الأرخص", value: "cheapest" },
  { name: "الأغلى", value: "most_expensive" },
];

export default function ProductSort() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const currentSort = searchParams.get("sort_by") || "latest";
  const currentSortLabel =
    sortOptions.find((opt) => opt.value === currentSort)?.name || "الأحدث";

  const handleSort = (sortValue: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("sort_by", sortValue);
    replace(`${pathname}?${params.toString()}`);
  };

  return (
    <Menu as="div" className="relative inline-block text-left" dir="rtl">
      <div>
        <Menu.Button className="group inline-flex justify-center text-sm font-medium text-gray-700 hover:text-gray-900">
          الترتيب: {currentSortLabel}
          <ChevronDownIcon
            className="mr-1 -ml-1 h-5 w-5 flex-shrink-0 text-gray-400 group-hover:text-gray-500"
            aria-hidden="true"
          />
        </Menu.Button>
      </div>

      <Transition
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <Menu.Items className="absolute left-0 z-10 mt-2 w-40 origin-top-left rounded-md bg-white shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none">
          <div className="py-1">
            {sortOptions.map((option) => (
              <Menu.Item key={option.value}>
                {({ active }) => (
                  <button
                    onClick={() => handleSort(option.value)}
                    className={`${
                      active ? "bg-gray-100" : ""
                    } block px-4 py-2 text-sm w-full text-right ${
                      currentSort === option.value
                        ? "font-medium text-gray-900"
                        : "text-gray-500"
                    }`}
                  >
                    {option.name}
                  </button>
                )}
              </Menu.Item>
            ))}
          </div>
        </Menu.Items>
      </Transition>
    </Menu>
  );
}
