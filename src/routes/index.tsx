import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Preloader } from "@/components/Preloader";
import { MagicalBackground } from "@/components/MagicalBackground";
import { HogwartsLetter } from "@/components/HogwartsLetter";
import { HouseSelection } from "@/components/HouseSelection";
import { MagicalJourney } from "@/components/MagicalJourney";
import { MaraudersMap } from "@/components/MaraudersMap";
import { PotionBrewing } from "@/components/PotionBrewing";
import { GoldenSnitch } from "@/components/GoldenSnitch";
import { SpellCaster } from "@/components/SpellCaster";
import { FinalEnding } from "@/components/FinalEnding";
import { AudioToggle } from "@/components/AudioToggle";
import { HogwartsExpress } from "@/components/HogwartsExpress";
import { BackButton } from "@/components/BackButton";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "A Magical Birthday — For Dishaa" },
      {
        name: "description",
        content:
          "An immersive Harry Potter–inspired birthday experience for Dishaa: Hogwarts letter, sorting, the Express, Marauder's Map, potions, spells, and a love letter written in magic.",
      },
      { property: "og:title", content: "A Magical Birthday — For Dishaa" },
      { property: "og:description", content: "Step into a magical world built only for her birthday." },
    ],
  }),
});

// 🪄 Personalize her name here
const HER_NAME = "Dishaa";

type Stage = "preloader" | "letter" | "sorting" | "journey";

const ORDER: Stage[] = ["preloader", "letter", "sorting", "journey"];

function Index() {
  const [stage, setStage] = useState<Stage>("preloader");

  useEffect(() => {
    if (stage !== "preloader") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [stage]);

  const goBack = () => {
    const idx = ORDER.indexOf(stage);
    if (idx > 1) setStage(ORDER[idx - 1]);
  };

  const showBack = stage !== "preloader" && stage !== "letter";

  return (
    <main className="relative min-h-screen w-full bg-background overflow-x-hidden">
      {stage === "preloader" && <Preloader onComplete={() => setStage("letter")} />}

      {stage !== "preloader" && (
        <>
          <MagicalBackground />
          <AudioToggle />
          <GoldenSnitch />
          {showBack && <BackButton onBack={goBack} />}
        </>
      )}

      {stage === "letter" && <HogwartsLetter name={HER_NAME} onContinue={() => setStage("sorting")} />}
      {stage === "sorting" && <HouseSelection onContinue={() => setStage("journey")} />}

      {stage === "journey" && (
        <>
          <MagicalJourney />
          <HogwartsExpress />
          <MaraudersMap />
          <PotionBrewing />
          <SpellCaster />
          <FinalEnding name={HER_NAME} />
        </>
      )}
    </main>
  );
}
