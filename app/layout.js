import "./globals.css";

export const metadata = {
  title: "YT Plan | Xpro IT channel bases",
  description: "Topic research bases for all Xpro IT YouTube channels",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-zinc-50 text-zinc-900 antialiased">{children}</body>
    </html>
  );
}
