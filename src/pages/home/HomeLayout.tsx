export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh w-dvw bg-[radial-gradient(1200px_800px_at_20%_-10%,#f1f5f9_0%,transparent_60%),radial-gradient(1200px_800px_at_120%_10%,#e0f2fe_0%,transparent_55%)]">
      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(8px)} to { opacity:1; transform:translateY(0)} }
        .fade-up { animation: fadeUp .6s cubic-bezier(.22,1,.36,1) both }
        .fade-up-delay-1 { animation-delay: .06s }
        .fade-up-delay-2 { animation-delay: .12s }
        .fade-up-delay-3 { animation-delay: .18s }
        .fade-up-delay-4 { animation-delay: .24s }
        .fade-up-delay-5 { animation-delay: .30s }
      `}</style>
      <main className="px-6 py-8 min-h-dvh flex items-start lg:items-center justify-center">
        <div className="fade-up max-w-[680px] w-full rounded-3xl bg-white/70 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.06)] border border-black/5 p-6 md:p-10">
          {children}
        </div>
      </main>
    </div>
  );
}
