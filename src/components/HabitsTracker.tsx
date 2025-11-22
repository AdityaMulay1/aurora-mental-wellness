import { useState, useEffect } from 'react';
import { ArrowLeft, Plus, Check, Trash2, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';

interface HabitsTrackerProps {
  onBack: () => void;
}

interface Habit {
  id: string;
  name: string;
  completed: boolean;
  streak: number;
  lastCompleted?: string;
}

const defaultHabits: Habit[] = [
  { id: '1', name: 'Drink water', completed: false, streak: 3 },
  { id: '2', name: 'Walk outside', completed: false, streak: 5 },
  { id: '3', name: 'Morning stretch', completed: false, streak: 2 },
  { id: '4', name: 'Evening gratitude', completed: false, streak: 7 },
  { id: '5', name: 'Screen-free before bed', completed: false, streak: 1 },
];

export function HabitsTracker({ onBack }: HabitsTrackerProps) {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newHabitName, setNewHabitName] = useState('');

  // Load habits from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('daily_habits');
    if (saved) {
      setHabits(JSON.parse(saved));
    } else {
      setHabits(defaultHabits);
    }
  }, []);

  // Save habits to localStorage whenever they change
  useEffect(() => {
    if (habits.length > 0) {
      localStorage.setItem('daily_habits', JSON.stringify(habits));
    }
  }, [habits]);

  // Reset completed status daily
  useEffect(() => {
    const today = new Date().toDateString();
    const lastReset = localStorage.getItem('habits_last_reset');
    
    if (lastReset !== today) {
      setHabits((prev) =>
        prev.map((habit) => ({
          ...habit,
          completed: false,
        }))
      );
      localStorage.setItem('habits_last_reset', today);
    }
  }, []);

  const toggleHabit = (id: string) => {
    const today = new Date().toDateString();
    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id === id) {
          const isCompleting = !habit.completed;
          const wasCompletedYesterday = habit.lastCompleted === new Date(Date.now() - 86400000).toDateString();
          
          return {
            ...habit,
            completed: isCompleting,
            streak: isCompleting ? (wasCompletedYesterday ? habit.streak + 1 : 1) : Math.max(0, habit.streak - 1),
            lastCompleted: isCompleting ? today : habit.lastCompleted,
          };
        }
        return habit;
      })
    );
  };

  const addHabit = () => {
    if (newHabitName.trim()) {
      const newHabit: Habit = {
        id: Date.now().toString(),
        name: newHabitName,
        completed: false,
        streak: 0,
      };
      setHabits((prev) => [...prev, newHabit]);
      setNewHabitName('');
      setShowAddForm(false);
    }
  };

  const deleteHabit = (id: string) => {
    if (confirm('Are you sure you want to delete this habit?')) {
      setHabits((prev) => prev.filter((habit) => habit.id !== id));
    }
  };

  const completedCount = habits.filter((h) => h.completed).length;
  const totalCount = habits.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-green-500 to-emerald-500 text-white p-6 pb-8">
        <button onClick={onBack} className="mb-4 hover:opacity-70 transition-opacity">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1>Daily Habits</h1>
        <p className="text-white/80">
          Small steps lead to big changes
        </p>
      </div>

      <div className="p-6 pb-24">
        {/* Progress Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/70 backdrop-blur-md rounded-2xl p-5 border border-white/40 mb-6 shadow-sm"
        >
          <div className="flex justify-between items-center mb-3">
            <div>
              <div className="text-gray-700">Today's Progress</div>
              <div className="text-xs text-gray-500 mt-1">
                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl text-purple-600">
                {completedCount}/{totalCount}
              </div>
              <div className="text-xs text-gray-500">
                {Math.round(progress)}% complete
              </div>
            </div>
          </div>
          <div className="w-full bg-purple-100 rounded-full h-3 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-gradient-to-r from-green-400 to-emerald-400"
            />
          </div>
        </motion.div>

        {/* Habits List */}
        <div className="space-y-3 mb-6">
          {habits.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Check className="w-8 h-8 text-green-400" />
              </div>
              <p className="text-gray-600 mb-4">No habits yet. Start building your routine!</p>
            </motion.div>
          )}

          {habits.map((habit, index) => (
            <motion.div
              key={habit.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="relative group"
            >
              <button
                onClick={() => toggleHabit(habit.id)}
                className={`w-full p-4 rounded-2xl border-2 transition-all ${
                  habit.completed
                    ? 'border-green-400 bg-gradient-to-r from-green-400 to-emerald-400 text-white shadow-xl'
                    : 'border-white/40 bg-white/70 backdrop-blur-md hover:border-purple-300 shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                        habit.completed
                          ? 'border-white bg-white/20'
                          : 'border-gray-300'
                      }`}
                    >
                      {habit.completed && <Check className="w-4 h-4" />}
                    </div>
                    <div className="text-left">
                      <div className={habit.completed ? '' : 'text-gray-800'}>
                        {habit.name}
                      </div>
                      {habit.streak > 0 && (
                        <div className={`text-xs mt-0.5 ${habit.completed ? 'text-white/80' : 'text-gray-500'}`}>
                          🔥 {habit.streak} day streak
                        </div>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteHabit(habit.id);
                    }}
                    className={`ml-2 p-2 rounded-lg transition-opacity ${
                      habit.completed ? 'text-white/60 hover:text-white' : 'text-red-400 hover:text-red-600'
                    } opacity-0 group-hover:opacity-100`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Add Habit Form */}
        {showAddForm ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-purple-100"
          >
            <label className="block text-sm text-gray-700 mb-2">New Habit</label>
            <input
              type="text"
              value={newHabitName}
              onChange={(e) => setNewHabitName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addHabit()}
              placeholder="e.g., Meditate for 5 minutes"
              className="w-full p-3 rounded-xl border border-purple-200 bg-white/60 focus:border-purple-400 focus:outline-none mb-3"
              autoFocus
            />
            <div className="flex gap-2">
              <button
                onClick={addHabit}
                disabled={!newHabitName.trim()}
                className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add Habit
              </button>
              <button
                onClick={() => {
                  setShowAddForm(false);
                  setNewHabitName('');
                }}
                className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-xl hover:bg-gray-300 transition-all"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        ) : (
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full p-4 rounded-2xl bg-white/80 border border-gray-200 text-purple-600 hover:bg-white/90 hover:shadow-md transition-all flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add New Habit
          </button>
        )}

        {/* Encouragement */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 bg-white/70 backdrop-blur-md rounded-2xl p-5 border border-white/40 text-center shadow-sm"
        >
          <p className="text-purple-800 italic">
            {completedCount === totalCount && totalCount > 0
              ? "Amazing work! You completed all your habits today! 🎉"
              : completedCount > 0
              ? `Great progress! Keep going, you're doing wonderful! 💪`
              : "Every small step counts. Start with just one habit today! 🌟"}
          </p>
        </motion.div>
      </div>
    </div>
  );
}