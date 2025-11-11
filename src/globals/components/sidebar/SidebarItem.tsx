"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CiBookmarkCheck } from "react-icons/ci";

interface Props {
  title: string;
  href: string;
  icon: React.ReactNode;
}

export const SidebarItem = ({ title, href, icon }: Props) => {
  const currPath = usePathname();
  return (
    <li>
      <Link
        href={href}
        className={`relative px-4 py-3 flex items-center space-x-4 rounded-xl  
          hover:bg-gradient-to-r hover:from-sky-600 hover:to-cyan-400 hover:text-white
          ${
            currPath === href
              ? "text-white bg-gradient-to-r from-sky-600 to-cyan-400"
              : ""
          } `}
      >
        {icon}
        <span className="-mr-1 font-medium">{title}</span>
      </Link>
    </li>
  );
};
