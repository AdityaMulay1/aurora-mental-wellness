import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface WelcomeProps {
  name: string;
  onContinue: () => void;
}

export function Welcome({ name, onContinue }: WelcomeProps) {
  return (
    <div 
      className="min-h-screen flex flex-col justify-between p-6 cursor-pointer" 
      onClick={onContinue}
    >
      <div className="flex-1 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
  
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-8 h-8 text-white" />
              <h1 className="text-4xl font-bold text-white">Aurora</h1>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-2xl text-white mb-4">
              Welcome to Aurora, {name}!
            </h2>
            <p className="text-white/80 text-lg">
              Your journey to mental wellness starts here
            </p>
          </motion.div>
        </motion.div>
      </div>


    </div>
  );
}