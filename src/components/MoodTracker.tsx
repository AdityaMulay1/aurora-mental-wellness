import { useState, useEffect } from 'react';
import { ArrowLeft, Heart, Calendar, TrendingUp, Smile } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MoodTrackerProps {
  onBack: () => void;
}

type Mood = 'great' | 'good' | 'okay' | 'down' | 'struggling';

interface MoodOption {
  id: Mood;
  emoji: string;
  label: string;
  color: string;
  description: string;
}

interface MoodEntry {
  id: string;
  mood: Mood;
  note?: string;
  date: string;
  timestamp: number;
}

const moodOptions: MoodOption[] = [
  { id: 'great', emoji: '😊', label: 'Great', color: 'from-green-400 to-emerald-400', description: 'Feeling wonderful!' },
  { id: 'good', emoji: '🙂', label: 'Good', color: 'from-blue-400 to-cyan-400', description: 'Pretty positive' },
  { id: 'okay', emoji: '😐', label: 'Okay', color: 'from-yellow-400 to-orange-400', description: 'Just alright' },
  { id: 'down', emoji: '😔', label: 'Down', color: 'from-orange-400 to-red-400', description: 'Feeling low' },
  { id: 'struggling', emoji: '😢', label: 'Struggling', color: 'from-red-400 to-pink-400', description: 'Having a hard time' },
];

const moodValues: Record<Mood, number> = {
  great: 5,
  good: 4,
  okay: 3,
  down: 2,
  struggling: 1,
};

export function MoodTracker({ onBack }: MoodTrackerProps) {
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [view, setView] = useState<'select' | 'success'>('select');

  // Load mood entries from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('mood_entries');
    if (saved) {
      setEntries(JSON.parse(saved));
    }
  }, []);

  const handleSave = () => {
    if (selectedMood) {
      setSaving(true);
      
      const newEntry: MoodEntry = {
        id: Date.now().toString(),
        mood: selectedMood,
        note: note.trim() || undefined,
        date: new Date().toISOString(),
        timestamp: Date.now(),
      };

      const updatedEntries = [newEntry, ...entries];
      setEntries(updatedEntries);
      localStorage.setItem('mood_entries', JSON.stringify(updatedEntries));

      setTimeout(() => {
        setSaving(false);
        setView('success');
        setTimeout(() => {
          onBack();
        }, 2000);
      }, 500);
    }
  };

  // Get weekly mood data
  const getWeeklyMoodData = () => {
    const today = new Date();
    const weekData = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toDateString();
      
      const dayEntries = entries.filter(entry => 
        new Date(entry.date).toDateString() === dateStr
      );
      
      const avgMood = dayEntries.length > 0
        ? dayEntries.reduce((sum, entry) => sum + moodValues[entry.mood], 0) / dayEntries.length
        : 0;
      
      weekData.push({
        day: date.toLocaleDateString('en-US', { weekday: 'short' })[0],
        value: avgMood,
        hasData: dayEntries.length > 0,
      });
    }
    
    return weekData;
  };

  const weeklyData = getWeeklyMoodData();
  const todayEntries = entries.filter(entry => 
    new Date(entry.date).toDateString() === new Date().toDateString()
  );

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white p-6 pb-8">
        <button onClick={onBack} className="mb-4 hover:opacity-70 transition-opacity">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-2 mb-2">
          <Heart className="w-6 h-6" />
          <h1 className="text-xl font-semibold">Mood Check-in</h1>
        </div>
        <p className="text-white/80">
          {view === 'select' ? 'How are you feeling right now?' : 'Check-in saved!'}
        </p>
      </div>

      <div className="p-6 pb-24">
        <AnimatePresence mode="wait">
          {view === 'select' ? (
            <motion.div
              key="select"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Date & Time */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">
                    {new Date().toLocaleDateString('en-US', { 
                      weekday: 'long',
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </span>
                </div>
                {todayEntries.length > 0 && (
                  <div className="text-xs text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                    {todayEntries.length} {todayEntries.length === 1 ? 'entry' : 'entries'} today
                  </div>
                )}
              </div>

              {/* Mood Selection */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Select your mood</h3>
                <div className="space-y-3">
                  {moodOptions.map((mood, index) => (
                    <motion.button
                      key={mood.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => setSelectedMood(mood.id)}
                      className={`w-full p-4 rounded-2xl border-2 transition-all ${
                        selectedMood === mood.id
                          ? `border-purple-400 bg-gradient-to-r ${mood.color} text-white shadow-xl scale-105`
                          : 'border-gray-200 bg-white hover:border-purple-300 hover:scale-[1.02] shadow-md'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-3xl">{mood.emoji}</span>
                        <div className="text-left flex-1">
                          <div className="text-lg font-medium">{mood.label}</div>
                          <div className={`text-sm ${selectedMood === mood.id ? 'text-white/80' : 'text-gray-500'}`}>
                            {mood.description}
                          </div>
                        </div>
                        {selectedMood === mood.id && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center"
                          >
                            <div className="w-3 h-3 bg-white rounded-full" />
                          </motion.div>
                        )}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Optional Note */}
              <AnimatePresence>
                {selectedMood && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-6 overflow-hidden"
                  >
                    <label className="block text-gray-700 font-medium mb-2">
                      Add a note <span className="text-gray-400 text-sm font-normal">(Optional)</span>
                    </label>
                    <textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="What's on your mind? How are you feeling?"
                      className="w-full p-4 rounded-2xl border border-gray-200 bg-white focus:border-purple-400 focus:outline-none min-h-24 resize-none shadow-md"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Save Button */}
              {selectedMood && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  onClick={handleSave}
                  disabled={saving}
                  className={`w-full py-4 rounded-2xl transition-all font-medium ${
                    saving
                      ? 'bg-purple-400 text-white cursor-wait'
                      : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg'
                  }`}
                >
                  {saving ? 'Saving...' : 'Save Check-in'}
                </motion.button>
              )}

              {/* Weekly Overview */}
              {entries.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="mt-8 bg-white rounded-2xl p-5 shadow-lg border border-gray-100"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="w-5 h-5 text-purple-600" />
                    <h3 className="text-lg font-semibold text-gray-800">Your Week</h3>
                  </div>
                  <div className="flex justify-between items-end h-32 gap-2">
                    {weeklyData.map((day, index) => {
                      const heightPercent = day.hasData ? (day.value / 5) * 100 : 0;
                      return (
                        <div key={index} className="flex-1 flex flex-col items-center gap-2">
                          <div className="w-full relative" style={{ height: '100%' }}>
                            {day.hasData ? (
                              <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: `${heightPercent}%` }}
                                transition={{ delay: index * 0.1 }}
                                className="absolute bottom-0 w-full bg-gradient-to-t from-purple-400 to-pink-400 rounded-lg"
                              />
                            ) : (
                              <div className="absolute bottom-0 w-full h-2 bg-gray-300 rounded-lg" />
                            )}
                          </div>
                          <span className="text-xs text-gray-500 font-medium">{day.day}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-4 text-center text-xs text-gray-500">
                    Track your mood daily to see your patterns
                  </div>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-12"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
                className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <Smile className="w-12 h-12 text-white" />
              </motion.div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Check-in Saved!</h2>
              <p className="text-gray-600">
                Thank you for checking in with yourself
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}