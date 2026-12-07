import Link from "next/link";
import { notFound } from "next/navigation";
import { CHANNELS, getChannel } from "@/lib/channels";

export function generateStaticParams() {
  return CHANNELS.map((c) => ({ channel: c.slug }));
}

export async function generateMetadata({ params }) {
  const { channel } = await params;
  const c = getChannel(channel);
  return { title: c ? `${c.name} Base | YT Plan` : "YT Plan" };
}

export default async function ChannelPage({ params }) {
  const { channel } = await params;
  const c = getChannel(channel);
  if (!c) notFound();

  return (
    <div className="flex h-dvh flex-col">
      <nav className="flex shrink-0 items-center gap-1.5 overflow-x-auto bg-zinc-900 px-3 py-2">
        <Link href="/" className="mr-2 whitespace-nowrap px-2.5 py-1.5 font-bold text-white">
          YT Plan
        </Link>
        {CHANNELS.map((x) => (
          <Link
            key={x.slug}
            href={`/${x.slug}`}
            className={
              x.slug === c.slug
                ? "whitespace-nowrap rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-zinc-900"
                : "whitespace-nowrap rounded-lg px-3 py-1.5 text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white"
            }
          >
            {x.name}
          </Link>
        ))}
      </nav>
      <iframe className="w-full flex-1 border-0 bg-white" src={c.file} title={`${c.name} Base`} />
    </div>
  );
}
