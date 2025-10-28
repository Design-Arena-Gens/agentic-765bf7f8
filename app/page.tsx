"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const storyScenes = [
  {
    id: 1,
    text: "THE LAST NIGHT",
    duration: 3000,
    type: "title",
    bg: "bg-black",
  },
  {
    id: 2,
    text: "It was 3:00 AM when Sarah heard the first knock...",
    duration: 4000,
    type: "scene",
    bg: "bg-gradient-to-b from-gray-900 to-black",
  },
  {
    id: 3,
    text: "Three slow, deliberate knocks on her bedroom door.",
    duration: 4000,
    type: "scene",
    bg: "bg-gradient-to-b from-gray-900 to-black",
  },
  {
    id: 4,
    text: "But she lived alone.",
    duration: 4000,
    type: "scene",
    bg: "bg-black",
  },
  {
    id: 5,
    text: "She pulled the covers over her head, heart pounding...",
    duration: 4500,
    type: "scene",
    bg: "bg-gradient-to-b from-red-950 to-black",
  },
  {
    id: 6,
    text: "KNOCK... KNOCK... KNOCK...",
    duration: 3000,
    type: "impact",
    bg: "bg-black",
  },
  {
    id: 7,
    text: "The knocking grew louder. Faster.",
    duration: 4000,
    type: "scene",
    bg: "bg-gradient-to-b from-red-900 to-black",
  },
  {
    id: 8,
    text: "Her phone was charging across the room. The door was locked... wasn't it?",
    duration: 5000,
    type: "scene",
    bg: "bg-gradient-to-b from-gray-900 to-black",
  },
  {
    id: 9,
    text: "Then... silence.",
    duration: 4000,
    type: "scene",
    bg: "bg-black",
  },
  {
    id: 10,
    text: "Sarah held her breath, listening...",
    duration: 4000,
    type: "scene",
    bg: "bg-gradient-to-b from-gray-900 to-black",
  },
  {
    id: 11,
    text: "A whisper came from beneath her bed:",
    duration: 4000,
    type: "scene",
    bg: "bg-gradient-to-b from-red-950 to-black",
  },
  {
    id: 12,
    text: '"Why didn\'t you answer the door?"',
    duration: 5000,
    type: "impact",
    bg: "bg-red-950",
  },
  {
    id: 13,
    text: "THE END",
    duration: 4000,
    type: "title",
    bg: "bg-black",
  },
];

export default function HorrorStory() {
  const [currentScene, setCurrentScene] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showStart, setShowStart] = useState(true);
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (isPlaying && currentScene < storyScenes.length) {
      const timer = setTimeout(() => {
        setCurrentScene((prev) => prev + 1);
      }, storyScenes[currentScene].duration);

      return () => clearTimeout(timer);
    } else if (currentScene >= storyScenes.length) {
      setIsPlaying(false);
      setTimeout(() => {
        setShowStart(true);
        setCurrentScene(0);
      }, 2000);
    }
  }, [currentScene, isPlaying]);

  const playSound = (frequency: number, duration: number) => {
    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContext();
    }

    const ctx = audioContextRef.current;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = "sine";

    gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration / 1000);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration / 1000);
  };

  const startStory = () => {
    setShowStart(false);
    setIsPlaying(true);
    playSound(110, 300);
  };

  useEffect(() => {
    if (isPlaying && currentScene > 0) {
      const scene = storyScenes[currentScene];
      if (scene.type === "impact") {
        playSound(55, 500);
      } else if (scene.type === "title") {
        playSound(82.41, 400);
      }
    }
  }, [currentScene, isPlaying]);

  const scene = storyScenes[currentScene];

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        {showStart ? (
          <motion.div
            key="start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black flex items-center justify-center cursor-pointer"
            onClick={startStory}
          >
            <div className="text-center">
              <motion.h1
                className="text-6xl md:text-8xl font-nosifer text-red-600 mb-8 flicker"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                THE LAST NIGHT
              </motion.h1>
              <motion.p
                className="text-2xl text-gray-400 font-light"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Click to begin...
              </motion.p>
              <p className="text-sm text-gray-600 mt-4">
                🎧 Headphones recommended • Turn up your volume
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={`scene-${scene?.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className={`absolute inset-0 ${scene?.bg} flex items-center justify-center p-8`}
          >
            {scene?.type === "title" ? (
              <motion.h1
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-5xl md:text-7xl font-nosifer text-red-600 text-center flicker"
              >
                {scene.text}
              </motion.h1>
            ) : scene?.type === "impact" ? (
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: [0.5, 1.2, 1], opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <h2 className="text-4xl md:text-6xl font-creepster text-red-500 glitch">
                  {scene.text}
                </h2>
              </motion.div>
            ) : (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1 }}
                className="max-w-4xl"
              >
                <p className="text-2xl md:text-4xl text-gray-200 text-center font-light leading-relaxed tracking-wide">
                  {scene?.text}
                </p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Vignette effect */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-radial from-transparent via-transparent to-black opacity-60" />

      {/* Grain overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.15]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Progress indicator */}
      {isPlaying && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
          {storyScenes.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentScene
                  ? "bg-red-600 scale-125"
                  : index < currentScene
                  ? "bg-red-800"
                  : "bg-gray-700"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
