"use client";
import { useState } from "react";
import { HiChevronDown, HiChevronUp } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";
import { MenuItem } from "@/types/headerTypes";
import Link from "next/link";

export default function Menu({
  items,
  side,
}: {
  items: MenuItem[];
  side: string;
}) {
  return (
    <div
      className="flex flex-row items-center justify-center space-x-1 text-black py-4"
      dir="ltr"
    >
      {items.map((item) => (
        <MenuItemComponent item={item} key={item.id} side={side} />
      ))}
    </div>
  );
}

const MenuItemComponent = ({ item }: { item: MenuItem; side: string }) => {
  const [open, setOpen] = useState(false);
  const hasChildren = (item.children_menus?.length || item.menus?.length) > 0;
  const subItems = item.children_menus || item.menus || [];

  return (
    <div
      className="relative group"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {hasChildren ? (
        <button
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-haspopup="true"
          className="flex items-center px-4 py-2 cursor-pointer hover:bg-gray-100 rounded-lg whitespace-nowrap transition-all duration-200"
        >
          <span className="text-black text-md">{item.title}</span>
          <span className="mr-2 text-gray-500">
            {open ? <HiChevronUp /> : <HiChevronDown />}
          </span>
        </button>
      ) : (
        <Link
          href={`/${item.link !== "/" ? item.link : ""}` || "#"}
          className="flex items-center px-4 py-2 hover:bg-gray-100 rounded-lg whitespace-nowrap transition-all duration-200"
        >
          <span className="text-black text-md">{item.title}</span>
        </Link>
      )}

      {hasChildren && (
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className={`absolute top-full mt-0 bg-white rounded-lg shadow-lg z-50 py-2 grid grid-cols-3 gap-2 w-[510px] overflow-hidden`}
            >
              {subItems.map((child) => (
                <div key={child.id} className="px-2">
                  <Link
                    href={`${child.link}` || "#"}
                    className="block px-2 py-2 hover:bg-gray-100 rounded text-left"
                  >
                    {child.title}
                  </Link>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
};
