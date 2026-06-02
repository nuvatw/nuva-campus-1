import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "我們搬家了 | nuva",
  robots: {
    index: false,
    follow: true,
  },
};

export default function MovedPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#faf7ef] px-6 text-[#24312b]">
      <section className="flex w-full max-w-sm flex-col items-center text-center">
        <h1 className="text-4xl font-bold tracking-normal sm:text-5xl">
          我們搬家了
        </h1>
        <a
          className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-lg bg-[#24312b] px-6 text-base font-semibold tracking-normal text-white transition hover:bg-[#111814] focus:outline-none focus:ring-2 focus:ring-[#24312b] focus:ring-offset-4 focus:ring-offset-[#faf7ef]"
          href="https://campus.meetnuva.com"
        >
          前往新家
        </a>
      </section>
    </div>
  );
}
