"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import Link from "next/link";

export function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="flex items-center justify-between px-10 py-4 bg-gray-100 dark:bg-gray-800 shadow-md">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
        MyApp
      </h1>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <Link href="/en" className="hover:text-blue-500 font-medium">
            English
          </Link>
          <span>|</span>
          <Link href="/ar" className="hover:text-blue-500 font-medium">
            العربية
          </Link>
        </div>

        {session ? (
          <button
            onClick={() => signOut()}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium"
          >
            Sign Out
          </button>
        ) : (
          <button
            onClick={() => signIn()}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium"
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
}
