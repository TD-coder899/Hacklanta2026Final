import { useState } from "react";
import { motion } from "motion/react";
import {
  Sparkles,
  Heart,
  Brain,
  Activity,
  Coffee,
  Music,
} from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";

interface CopingMechanism {
  icon: typeof Heart;
  title: string;
  description: string;
  color: string;
}

const copingMechanisms: CopingMechanism[] = [
  {
    icon: Heart,
    title: "Deep Breathing",
    description:
      "Take 5 deep breaths. Inhale for 4 counts, hold for 4, exhale for 4.",
    color: "#7f1d1d",
  },
  {
    icon: Brain,
    title: "Cognitive Reframing",
    description:
      'Challenge the thought: "Is this urge a fact or just a feeling?"',
    color: "#6B5010",
  },
  {
    icon: Activity,
    title: "Physical Activity",
    description:
      "Do 10 jumping jacks or take a quick 5-minute walk.",
    color: "#450a0a",
  },
  {
    icon: Coffee,
    title: "Grounding Technique",
    description:
      "Name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste.",
    color: "#8B6914",
  },
  {
    icon: Music,
    title: "Distraction Method",
    description:
      "Listen to your favorite song or call a supportive friend.",
    color: "#7f1d1d",
  },
  {
    icon: Sparkles,
    title: "Mindful Meditation",
    description:
      "Sit quietly and observe your thoughts without judgment for 3 minutes.",
    color: "#6B5010",
  },
];

const symbols = ["💎", "🍒", "🔔", "⭐", "🍀", "7️⃣"];

export function SlotMachine() {
  const [reels, setReels] = useState([0, 0, 0]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [credits, setCredits] = useState(100);
  const [bet] = useState(10);
  const [lastWin, setLastWin] = useState(0);
  const [result, setResult] = useState<CopingMechanism | null>(null);

  const spinReels = () => {
    if (credits < bet || isSpinning) return;

    setCredits((c) => c - bet);
    setIsSpinning(true);
    setResult(null);
    setLastWin(0);

    const newReels = [...reels];

    setTimeout(() => {
      newReels[0] = Math.floor(Math.random() * symbols.length);
      setReels([...newReels]);
    }, 400);

    setTimeout(() => {
      newReels[1] = Math.floor(Math.random() * symbols.length);
      setReels([...newReels]);
    }, 800);

    setTimeout(() => {
      newReels[2] = Math.floor(Math.random() * symbols.length);
      setReels([...newReels]);

      const [a, b, c] = newReels;
      let win = 0;

      if (a === b && b === c) {
        win = 100;
      } else if (a === b || b === c || a === c) {
        win = 25;
      }

      if (win > 0) {
        setCredits((c) => c + win);
        setLastWin(win);
        const randomTool =
          copingMechanisms[
            Math.floor(Math.random() * copingMechanisms.length)
          ];
        setResult(randomTool);
      }

      setIsSpinning(false);
    }, 1200);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="bg-red-900 p-6 rounded-2xl shadow-2xl border-4 border-yellow-700">
        <h2 className="text-3xl text-center font-bold text-yellow-400 mb-4">
          🎰 Coping Slots 🎰
        </h2>

        {/* Reels */}
        <div className="grid grid-cols-3 gap-4 bg-black p-4 rounded-xl border-4 border-yellow-600">
          {reels.map((r, i) => (
            <motion.div
              key={i}
              animate={{ y: isSpinning ? [0, -50, 0] : 0 }}
              transition={{ repeat: isSpinning ? Infinity : 0, duration: 0.3 }}
              className="text-5xl text-center bg-zinc-900 p-6 rounded-lg border border-yellow-500"
            >
              {symbols[r]}
            </motion.div>
          ))}
        </div>

        {/* Controls */}
        <div className="flex justify-between items-center mt-6">
          <div className="text-yellow-300">
            <p>Credits: {credits}</p>
            <p>Bet: {bet}</p>
            <p>Last Win: {lastWin}</p>
          </div>

          <Button
            onClick={spinReels}
            disabled={isSpinning}
            className="w-24 h-24 rounded-full bg-yellow-500 text-black font-bold shadow-xl"
          >
            SPIN
          </Button>
        </div>

        {/* Result */}
        {result && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="mt-6 text-center bg-zinc-900 p-6 rounded-xl border border-yellow-600"
          >
            <div
              className="w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4"
              style={{ backgroundColor: result.color }}
            >
              <result.icon className="w-8 h-8 text-yellow-300" />
            </div>
            <h3 className="text-xl text-yellow-400 font-bold">
              {result.title}
            </h3>
            <p className="text-yellow-200 mt-2">
              {result.description}
            </p>
          </motion.div>
        )}
      </Card>
    </div>
  );
}
