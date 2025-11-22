import { Sparkles, Wind, CheckSquare, Bell, Sun, Moon, Cloud, Settings, User } from 'lucide-react';
import { motion } from 'motion/react';

type Screen = 'home' | 'mood' | 'chat' | 'breathing' | 'habits' | 'journal' | 'reminders' | 'settings';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
  userName: string;
}

export function HomeScreen({ onNavigate, userName }: HomeScreenProps) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 18 ? 'Good Afternoon' : 'Good Evening';
  const greetingIcon = hour < 12 ? <Sun className="w-6 h-6" /> : hour < 18 ? <Cloud className="w-6 h-6" /> : <Moon className="w-6 h-6" />;
  const profilePicture = localStorage.getItem('aurora-profile-picture');

  return (
    <div className="min-h-screen p-6 pb-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 bg-white rounded-2xl p-4 border border-gray-100 shadow-lg"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center overflow-hidden border-2 border-gray-100">
              {profilePicture ? (
                <img src={profilePicture} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <User className="w-6 h-6 text-purple-400" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 text-purple-600">
                {greetingIcon}
                <span className="text-gray-600">{greeting}</span>
              </div>
              <span className="text-gray-800 font-medium">{userName}</span>
            </div>
          </div>
          <button
            onClick={() => onNavigate('settings')}
            className="p-3 rounded-full bg-white shadow-md border border-gray-100 text-purple-600 hover:shadow-lg transition-all"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
        <h1 className="text-2xl font-bold text-purple-900 mb-1">Welcome to Aurora</h1>
        <p className="text-gray-600">
          Take a moment for yourself today
        </p>
      </motion.div>

      {/* Daily Check-in Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-6"
      >
        <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl p-6 text-white shadow-xl">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5" />
            <span className="text-sm opacity-90">Daily Check-in</span>
          </div>
          <h2 className="text-xl font-semibold mb-2">How are you feeling today?</h2>
          <p className="text-sm opacity-90 mb-4">
            Let's take a moment to reflect on your emotions
          </p>
          <button
            onClick={() => onNavigate('mood')}
            className="bg-white text-purple-600 hover:bg-gray-50 px-6 py-3 rounded-full transition-all shadow-md font-medium"
          >
            Start Check-in
          </button>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-3 mb-6"
      >
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
        
        <QuickActionCard
          icon={<Wind className="w-6 h-6" />}
          title="Breathing Exercise"
          description="3 minutes of calm"
          gradient="from-blue-400 to-cyan-400"
          onClick={() => onNavigate('breathing')}
        />
        
        <QuickActionCard
          icon={<CheckSquare className="w-6 h-6" />}
          title="Daily Habits"
          description="Track your wellness"
          gradient="from-green-400 to-emerald-400"
          onClick={() => onNavigate('habits')}
        />
        
        <QuickActionCard
          icon={<Bell className="w-6 h-6" />}
          title="Reminders"
          description="Set self-care alerts"
          gradient="from-orange-400 to-pink-400"
          onClick={() => onNavigate('reminders')}
        />
      </motion.div>

      {/* Affirmation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
      >
        <p className="text-purple-800 text-center italic font-medium">
          "You are worthy of peace and happiness"
        </p>
      </motion.div>
    </div>
  );
}

interface QuickActionCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: string;
  onClick: () => void;
}

function QuickActionCard({ icon, title, description, gradient, onClick }: QuickActionCardProps) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-white rounded-2xl p-4 shadow-lg border border-gray-100 hover:shadow-xl hover:scale-[1.02] transition-all flex items-center gap-4 group"
    >
      <div className={`bg-gradient-to-br ${gradient} rounded-xl p-3 text-white group-hover:scale-110 transition-transform shadow-md`}>
        {icon}
      </div>
      <div className="flex-1 text-left">
        <div className="text-gray-900 font-medium">{title}</div>
        <div className="text-sm text-gray-500">{description}</div>
      </div>
    </button>
  );
}