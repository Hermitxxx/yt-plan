import Link from "next/link";
import { CHANNELS } from "@/lib/channels";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-10 sm:py-14">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">YT Plan</h1>
      <p className="mt-3 max-w-2xl text-zinc-600">
        Topic research bases for every channel. Pick a channel to see its devices, folders and
        topic lists, what is done and what is still to make.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CHANNELS.map((c) => (
          <Link
            key={c.slug}
            href={`/${c.slug}`}
            className="group flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div className="flex items-center gap-3">
              <div
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl font-extrabold text-white"
                style={{ background: c.color }}
              >
                {c.short}
              </div>
              <h2 className="text-lg font-semibold">{c.name}</h2>
            </div>
            <p className="text-[15px] text-zinc-600">{c.lane}</p>
            <span className="mt-auto text-sm font-semibold" style={{ color: c.color }}>
              Open base →
            </span>
          </Link>
        ))}
      </div>

      <p className="mt-8 text-sm text-zinc-500">
        Status changes (Pending, In progress, Done) are synced with MongoDB so the whole team sees
        updates.
      </p>
    </main>
  );
}
