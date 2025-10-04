"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import { useI18n, useChangeLocale, useCurrentLocale } from "@/i18n/client";

export function Navbar() {
  const { data: session } = useSession();
  const t = useI18n();
  const changeLocale = useChangeLocale();
  const currentLocale = useCurrentLocale();

  const handleChangeLanguage = (lang: "en" | "ar") => {
    localStorage.setItem("locale", lang);
    changeLocale(lang);
  };

  return (
    <div className="flex justify-between py-4 px-10 bg-gray-200 dark:bg-gray-800">
      <h1 className="text-3xl font-bold mb-4">
        {t("welcome") + (session ? `, ${session.user?.name}` : `, ${t("guest")}`)}
      </h1>

      <div className="flex gap-4 items-center">
        {session ? (
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            onClick={() => signOut()}
          >
            {t("logout")}
          </button>
        ) : (
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            onClick={() => signIn()}
          >
            {t("login")}
          </button>
        )}

        <button
          className={`px-3 py-1 border rounded ${currentLocale === "en" ? "bg-blue-100 dark:bg-blue-900" : ""}`}
          onClick={() => handleChangeLanguage("en")}
        >
          EN
        </button>
        <button
          className={`px-3 py-1 border rounded ${currentLocale === "ar" ? "bg-blue-100 dark:bg-blue-900" : ""}`}
          onClick={() => handleChangeLanguage("ar")}
        >
          AR
        </button>
      </div>
    </div>
  );
}