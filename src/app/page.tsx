import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center flex-1 gap-8 py-24 px-6">
      <Image src="/logo.png" alt="G-Pain Workout App" width={180} height={180} priority />
      <div className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-yellow-400">G-PAIN</h1>
        <p className="mt-2 text-zinc-400 text-lg">Workout App</p>
      </div>
    </div>
  );
}
