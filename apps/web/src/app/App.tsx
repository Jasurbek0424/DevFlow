import logoOnDark from "@/shared/assets/logo/logo-on-dark.webp";

import "./styles/index.css";

export function App() {
  return (
    <div className="flex min-h-dvh flex-col bg-surface text-slate-100">
      <header className="border-b border-white/10 px-6 py-4">
        <img src={logoOnDark} alt="DevFlow" width={1194} height={250} className="h-8 w-auto" />
      </header>

      <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
        <h1 className="text-3xl font-bold">Your developer workspace</h1>
        <p className="max-w-prose text-slate-300">
          Expose local apps, test APIs, and inspect HTTP traffic in one place.
        </p>
      </main>
    </div>
  );
}
