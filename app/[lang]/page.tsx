import { getDictionary } from "../get-dictionary";

export async function generateStaticParams() {
  return [{ lang: "en" }, { lang: "ar" }];
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <main className="flex min-h-screen flex-col items-center text-5xl p-24">
      <h1>{dict.welcome}</h1>
      <p>{dict.guest}</p>
    </main>
  );
}
