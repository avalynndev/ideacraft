"use client";
import { Clapperboard, Clipboard, User, ChevronDown } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Navbar() {
  return (
    <header className="flex h-11 shrink-0 items-center justify-between gap-3 px-3 py-2 sm:px-2 pt-4">
      <div className="flex min-w-0 flex-1 items-center">
        <div className="mr-1 flex">
          <Link
            className="flex items-center gap-1.5 px-1 text-sm size-8 w-auto rounded-md py-1.5 border-0"
            href="/"
          >
            <Clapperboard />
            <span className="sr-only">IdeaCraft</span>
          </Link>
        </div>

        <span className="text-alpha-400 w-4 min-w-4 select-none text-center text-lg block">
          /
        </span>

        <div className="flex min-w-0 flex-1 items-center truncate text-start text-sm font-medium leading-[20px] pl-4">
          <div className="max-w-64 truncate pr-2">IdeaCraft</div>
        </div>
      </div>
      <div className="flex flex-1 items-center justify-end gap-2">
        <ThemeToggle />
      </div>
    </header>
  );
}
