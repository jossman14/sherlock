import Image from "next/image";
import { Scanner } from "./scanner";

export const dynamic = "force-static";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pb-24 sm:px-8">
      <header className="flex flex-wrap items-center justify-between gap-4 py-6">
        <div className="flex items-center gap-3">
          <Image src="/icon.svg" alt="" width={36} height={36} unoptimized />
          <div>
            <p className="text-sm font-semibold tracking-tight">Sherlock</p>
            <p className="eyebrow mt-0.5">Pencarian jejak username</p>
          </div>
        </div>
        <a
          href="https://github.com/sherlock-project/sherlock"
          target="_blank"
          rel="noreferrer noopener"
          className="chip transition hover:border-[var(--faint)] hover:text-[var(--ink)]"
        >
          sherlock-project · MIT
        </a>
      </header>

      <Scanner />
    </div>
  );
}
