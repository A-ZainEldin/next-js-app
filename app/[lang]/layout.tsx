import { ReactNode } from "react";
import { Navbar } from "../components/navbar";

export default async function LangLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params; 
  const isArabic = lang === "ar";

  return (
    <div dir={isArabic ? "rtl" : "ltr"}>
      <Navbar />
      <main>{children}</main>
    </div>
  );
}
