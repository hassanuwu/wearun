import { FluidScene } from "@/components/home/FluidScene";
import { Hero } from "@/components/home/Hero";
import { TechList } from "@/components/home/TechList";

export default function Home() {
  return (
    <main>
      <Hero />
      <TechList />
      <FluidScene />
    </main>
  );
}
