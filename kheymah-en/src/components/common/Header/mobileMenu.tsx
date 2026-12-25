"use client";
import { MenuItem } from "@/types/headerTypes";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { IoIosArrowForward } from "react-icons/io";
import Link from "next/link";

export default function MobileMenu({
  items,
  onClose,
}: {
  items: MenuItem[];
  onClose: () => void;
}) {
  return (
    <div className="border-t-[#069A9A] border-t-2" dir="ltr">
      {items.map((item) => (
        <MobileMenuItem onClose={onClose} key={item.id} item={item} />
      ))}
    </div>
  );
}

function MobileMenuItem({
  item,
  onClose,
}: {
  item: MenuItem;
  onClose: () => void;
}) {
  const [open, setOpen] = useState(false);
  const hasChildren = (item.children_menus?.length || item.menus?.length) > 0;
  const subItems = item.children_menus || item.menus || [];

  return (
    <div className="overflow-hidden">
      <div
        className="flex items-center justify-between cursor-pointer border-gray-300 h-12 border-b-[0.09rem] w-full"
        onClick={() => hasChildren && setOpen(!open)}
      >
        {hasChildren ? (
          <div className="content-center h-12 border-gray-300 border-r-[0.09rem] w-full pl-6 text-left">
            {item.title}
          </div>
        ) : (
          <Link
            onClick={onClose}
            href={item.link || "#"}
            className="w-full pl-6 text-left"
          >
            {item.title}
          </Link>
        )}
        {hasChildren && (
          <div
            className={`${
              open ? "bg-[#069A9A] text-white" : ""
            } transition duration-300 border-gray-300 w-14 h-full flex items-center justify-center`}
          >
            <IoIosArrowForward
              className={`${
                open ? "rotate-0" : "rotate-180"
              } transition duration-300`}
            />
          </div>
        )}
      </div>

      <AnimatePresence>
        {open && hasChildren && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden bg-gray-100"
          >
            {subItems.map((child) => (
              <Link
                key={child.id}
                href={child.link || "#"}
                className="block pl-6 text-left text-gray-500 hover:text-[#069A9A] border-gray-300 border-[0.01rem] h-12 leading-[3rem]"
                onClick={onClose}
              >
                {child.title}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
