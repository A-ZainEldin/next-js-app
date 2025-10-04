"use client";
import { useI18n } from "@/i18n/client";


export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1 className="text-5xl font-bold">
        {useI18n()("welcome")}
      </h1>
    </main>
  );
}