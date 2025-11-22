import { useState, useEffect } from 'react';
import { ArrowLeft, Play, Pause } from 'lucide-react';
import { motion } from 'motion/react';

interface BreathingExerciseProps {
  onBack: () => void;
}

type Phase = 'inhale' | 'hold' | 'exhale' | 'rest';

export function BreathingExercise({ onBack }: BreathingExerciseProps) {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<Phase>('inhale');
  const [count, setCount] = useState(4);
  const [cycles, setCycles] = useState(0);

  const phaseConfig = {
    inhale: { duration: 4, label: 'Breathe In', color: 'from-blue-400 to-cyan-400' },
    hold: { duration: 4, label: 'Hold', color: 'from-purple-400 to-blue-400' },
    exhale: { duration: 6, label: 'Breathe Out', color: 'from-pink-400 to-purple-400' },
    rest: { duration: 2, label: 'Rest', color: 'from-green-400 to-emerald-400' },
  };

  useEffect(() => {
    if (!isActive) return;

    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev <= 1) {
          // Move to next phase
          const phases: Phase[] = ['inhale', 'hold', 'exhale', 'rest'];
          const currentIndex = phases.indexOf(phase);
          const nextPhase = phases[(currentIndex + 1) % phases.length];
          
          if (nextPhase === 'inhale') {
            setCycles((prev) => prev + 1);
          }
          
          setPhase(nextPhase);
          return phaseConfig[nextPhase].duration;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, phase]);

  const handleToggle = () => {
    if (!isActive) {
      setPhase('inhale');
      setCount(4);
      setCycles(0);
    }
    setIsActive(!isActive);
  };

  const config = phaseConfig[phase];
  const progress = ((config.duration - count + 1) / config.duration) * 100;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white p-6 pb-8">
        <button onClick={onBack} className="mb-4 hover:opacity-70 transition-opacity">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1>Breathing Exercise</h1>
        <p className="text-white/80">
          Find your calm with guided breathing
        </p>
      </div>

      <div className="p-6 flex flex-col items-center justify-center min-h-[70vh]">
        {/* Breathing Circle */}
        <div className="relative w-64 h-64 mb-12">
          <motion.div
            animate={{
              scale: phase === 'inhale' ? 1.5 : phase === 'exhale' ? 0.7 : 1,
            }}
            transition={{
              duration: config.duration,
              ease: 'easeInOut',
            }}
            className={`w-full h-full rounded-full bg-gradient-to-br ${config.color} opacity-30 absolute inset-0`}
          />
          <motion.div
            animate={{
              scale: phase === 'inhale' ? 1.2 : phase === 'exhale' ? 0.85 : 1,
            }}
            transition={{
              duration: config.duration,
              ease: 'easeInOut',
            }}
            className={`w-full h-full rounded-full bg-gradient-to-br ${config.color} opacity-50 absolute inset-0`}
          />
          <div className={`w-full h-full rounded-full bg-gradient-to-br ${config.color} flex items-center justify-center relative`}>
            <div className="text-center text-white">
              <div className="text-5xl mb-2">{count}</div>
              <div className="text-lg">{config.label}</div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <button
          onClick={handleToggle}
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full hover:shadow-lg transition-all flex items-center gap-2 mb-6"
        >
          {isActive ? (
            <>
              <Pause className="w-5 h-5" />
              Pause
            </>
          ) : (
            <>
              <Play className="w-5 h-5" />
              Start
            </>
          )}
        </button>

        {/* Stats */}
        <div className="bg-white/70 backdrop-blur-md rounded-2xl p-5 border border-white/40 w-full max-w-xs shadow-sm">
          <div className="text-center">
            <div className="text-gray-500 text-sm mb-1">Cycles Completed</div>
            <div className="text-3xl text-purple-600">{cycles}</div>
          </div>
        </div>

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 bg-white/70 backdrop-blur-md rounded-2xl p-5 border border-white/40 shadow-sm"
        >
          <h3 className="text-gray-700 mb-2">How to practice:</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Find a comfortable position</li>
            <li>• Follow the breathing circle</li>
            <li>• Inhale through your nose</li>
            <li>• Exhale through your mouth</li>
            <li>• Focus on the rhythm</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}