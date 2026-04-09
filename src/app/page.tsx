import { CalendarCard } from "../components/CalendarCard";

export default function Home() {
  return (
    <main className="min-h-[100dvh] bg-zinc-50 dark:bg-zinc-950 p-4 md:p-8 flex items-center justify-center transition-colors">
      <CalendarCard />
    </main>
  );
}
