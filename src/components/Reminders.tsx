import { useState, useEffect } from 'react';
import { ArrowLeft, Bell, Plus, Trash2, Clock, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface RemindersProps {
  onBack: () => void;
}

interface Reminder {
  id: string;
  title: string;
  time: string;
  enabled: boolean;
  days: string[];
}

const defaultReminders: Reminder[] = [
  { id: '1', title: 'Morning check-in', time: '09:00', enabled: true, days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
  { id: '2', title: 'Breathing break', time: '14:00', enabled: true, days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
  { id: '3', title: 'Evening gratitude', time: '20:00', enabled: true, days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
];

const allDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function Reminders({ onBack }: RemindersProps) {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('09:00');
  const [selectedDays, setSelectedDays] = useState<string[]>(allDays);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  // Load reminders from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('reminders');
    if (saved) {
      setReminders(JSON.parse(saved));
    } else {
      setReminders(defaultReminders);
    }

    // Check notification permissions
    if ('Notification' in window) {
      setNotificationsEnabled(Notification.permission === 'granted');
    }
  }, []);

  // Save reminders to localStorage whenever they change
  useEffect(() => {
    if (reminders.length > 0) {
      localStorage.setItem('reminders', JSON.stringify(reminders));
    }
  }, [reminders]);

  // Request notification permission
  const requestNotificationPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      setNotificationsEnabled(permission === 'granted');
    }
  };

  const toggleReminder = (id: string) => {
    setReminders((prev) =>
      prev.map((reminder) =>
        reminder.id === id
          ? { ...reminder, enabled: !reminder.enabled }
          : reminder
      )
    );
  };

  const deleteReminder = (id: string) => {
    if (confirm('Delete this reminder?')) {
      setReminders((prev) => prev.filter((reminder) => reminder.id !== id));
    }
  };

  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day)
        ? prev.filter((d) => d !== day)
        : [...prev, day]
    );
  };

  const addReminder = () => {
    if (newTitle.trim() && selectedDays.length > 0) {
      const newReminder: Reminder = {
        id: Date.now().toString(),
        title: newTitle,
        time: newTime,
        enabled: true,
        days: selectedDays,
      };
      setReminders((prev) => [...prev, newReminder]);
      setNewTitle('');
      setNewTime('09:00');
      setSelectedDays(allDays);
      setShowAddForm(false);
    }
  };

  const activeRemindersCount = reminders.filter(r => r.enabled).length;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-500 to-pink-500 text-white p-6 pb-8">
        <button onClick={onBack} className="mb-4 hover:opacity-70 transition-opacity">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Bell className="w-6 h-6" />
              <h1>Reminders</h1>
            </div>
            <p className="text-white/80">
              {activeRemindersCount} active {activeRemindersCount === 1 ? 'reminder' : 'reminders'}
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 pb-24">
        {/* Notification Permission */}
        {!notificationsEnabled && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-orange-50 border border-orange-200 rounded-2xl p-4 mb-6 flex items-start gap-3"
          >
            <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="text-sm text-orange-900 mb-2">
                Enable notifications to receive reminders
              </div>
              <button
                onClick={requestNotificationPermission}
                className="text-sm bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-all"
              >
                Enable Notifications
              </button>
            </div>
          </motion.div>
        )}

        {/* Empty State */}
        {reminders.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-orange-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell className="w-10 h-10 text-orange-400" />
            </div>
            <h3 className="text-gray-700 mb-2">No Reminders Yet</h3>
            <p className="text-gray-500 text-sm mb-6">
              Create gentle nudges for your self-care routine
            </p>
          </motion.div>
        )}

        {/* Reminders List */}
        <div className="space-y-3 mb-6">
          {reminders.map((reminder, index) => (
            <motion.div
              key={reminder.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`bg-white/70 backdrop-blur-md rounded-2xl p-4 border-2 transition-all shadow-sm ${
                reminder.enabled ? 'border-white/40' : 'border-gray-200 opacity-60'
              }`}
            >
              <div className="flex items-start gap-3">
                <button
                  onClick={() => toggleReminder(reminder.id)}
                  className={`w-12 h-6 rounded-full transition-all flex items-center flex-shrink-0 ${
                    reminder.enabled ? 'bg-purple-500 justify-end' : 'bg-gray-300 justify-start'
                  }`}
                >
                  <div className="w-5 h-5 bg-white rounded-full mx-0.5 shadow-sm" />
                </button>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className={`${reminder.enabled ? 'text-gray-900' : 'text-gray-500'}`}>
                        {reminder.title}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <Clock className="w-4 h-4 text-purple-400" />
                        <span className="text-xl text-purple-600">{reminder.time}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteReminder(reminder.id)}
                      className="text-red-400 hover:text-red-600 transition-colors p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex gap-1 flex-wrap">
                    {reminder.days.map((day) => (
                      <span
                        key={day}
                        className={`text-xs px-2 py-1 rounded ${
                          reminder.enabled 
                            ? 'bg-purple-100 text-purple-600' 
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {day}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add Reminder Form */}
        <AnimatePresence>
          {showAddForm ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white/60 backdrop-blur-sm rounded-2xl p-5 border border-purple-100"
            >
              <h3 className="text-gray-700 mb-4">Create New Reminder</h3>
              
              <label className="block text-sm text-gray-700 mb-2">Title</label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g., Take a break"
                className="w-full p-3 rounded-xl border border-purple-200 bg-white/60 focus:border-purple-400 focus:outline-none mb-4"
                autoFocus
              />

              <label className="block text-sm text-gray-700 mb-2">Time</label>
              <input
                type="time"
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                className="w-full p-3 rounded-xl border border-purple-200 bg-white/60 focus:border-purple-400 focus:outline-none mb-4"
              />

              <label className="block text-sm text-gray-700 mb-2">Repeat on</label>
              <div className="flex gap-2 flex-wrap mb-4">
                {allDays.map((day) => (
                  <button
                    key={day}
                    onClick={() => toggleDay(day)}
                    className={`px-3 py-2 rounded-lg transition-all ${
                      selectedDays.includes(day)
                        ? 'bg-purple-500 text-white'
                        : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={addReminder}
                  disabled={!newTitle.trim() || selectedDays.length === 0}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Create Reminder
                </button>
                <button
                  onClick={() => {
                    setShowAddForm(false);
                    setNewTitle('');
                    setNewTime('09:00');
                    setSelectedDays(allDays);
                  }}
                  className="px-6 py-3 rounded-xl bg-gray-200 text-gray-700 hover:bg-gray-300 transition-all"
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
              Add New Reminder
            </button>
          )}
        </AnimatePresence>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 bg-white/70 backdrop-blur-md rounded-2xl p-5 border border-white/40 shadow-sm"
        >
          <h3 className="text-gray-700 mb-2">About Reminders</h3>
          <p className="text-sm text-gray-600 mb-3">
            Your reminders are saved locally and will persist across sessions. Enable browser notifications to receive alerts at your scheduled times.
          </p>
          <div className="text-xs text-gray-500 italic">
            Note: For notifications to work, keep this tab open or install Aurora as a web app.
          </div>
        </motion.div>
      </div>
    </div>
  );
}