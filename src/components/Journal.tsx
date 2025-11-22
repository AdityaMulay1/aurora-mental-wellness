import { useState, useEffect } from 'react';
import { ArrowLeft, BookOpen, Save, Calendar, Search, Sparkles, X, Edit3 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface JournalProps {
  onBack: () => void;
}

interface JournalEntry {
  id: string;
  date: Date;
  content: string;
  mood?: string;
  prompt?: string;
  wordCount: number;
}

type View = 'list' | 'write' | 'read';

const prompts = [
  "What made you smile today?",
  "What are you grateful for right now?",
  "What's one thing you learned today?",
  "How did you take care of yourself today?",
  "What would make tomorrow better?",
  "Describe a moment when you felt at peace",
  "What's weighing on your mind?",
  "What are you proud of accomplishing?",
  "Who or what brought you comfort today?",
  "What do you need to let go of?",
];

const moodEmojis = [
  { emoji: '😊', label: 'Happy', color: 'text-yellow-500' },
  { emoji: '😌', label: 'Peaceful', color: 'text-blue-500' },
  { emoji: '💭', label: 'Thoughtful', color: 'text-purple-500' },
  { emoji: '😔', label: 'Sad', color: 'text-gray-500' },
  { emoji: '😟', label: 'Anxious', color: 'text-orange-500' },
  { emoji: '🌟', label: 'Inspired', color: 'text-pink-500' },
];

export function Journal({ onBack }: JournalProps) {
  const [view, setView] = useState<View>('list');
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [content, setContent] = useState('');
  const [selectedMood, setSelectedMood] = useState<string | undefined>();
  const [currentPrompt, setCurrentPrompt] = useState(prompts[Math.floor(Math.random() * prompts.length)]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);
  const [showPrompts, setShowPrompts] = useState(false);

  // Load entries from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('journal_entries');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Convert date strings back to Date objects
      const entriesWithDates = parsed.map((entry: any) => ({
        ...entry,
        date: new Date(entry.date),
      }));
      setEntries(entriesWithDates);
    }
  }, []);

  // Save entries to localStorage whenever they change
  useEffect(() => {
    if (entries.length > 0) {
      localStorage.setItem('journal_entries', JSON.stringify(entries));
    }
  }, [entries]);

  const handleSave = () => {
    if (content.trim()) {
      const newEntry: JournalEntry = {
        id: Date.now().toString(),
        date: new Date(),
        content: content.trim(),
        mood: selectedMood,
        prompt: currentPrompt,
        wordCount: content.trim().split(/\s+/).length,
      };
      setEntries((prev) => [newEntry, ...prev]);
      setContent('');
      setSelectedMood(undefined);
      setCurrentPrompt(prompts[Math.floor(Math.random() * prompts.length)]);
      
      // Show success animation then go to list
      setTimeout(() => {
        setView('list');
      }, 500);
    }
  };

  const filteredEntries = entries.filter((entry) =>
    entry.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white p-6 pb-8">
        <button onClick={onBack} className="mb-4 hover:opacity-70 transition-opacity">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-6 h-6" />
              <h1>Journal</h1>
            </div>
            <p className="text-white/80">
              {view === 'write' ? 'Express your thoughts' : view === 'read' ? 'Reading entry' : `${entries.length} ${entries.length === 1 ? 'entry' : 'entries'}`}
            </p>
          </div>
          {view === 'list' && (
            <button
              onClick={() => setView('write')}
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-full transition-all flex items-center gap-2"
            >
              <Edit3 className="w-4 h-4" />
              Write
            </button>
          )}
        </div>
      </div>

      <div className="pb-24">
        <AnimatePresence mode="wait">
          {view === 'list' && (
            <motion.div
              key="list"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="p-6"
            >
              {/* Search */}
              <div className="mb-6">
                <div className="relative">
                  <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search your journal..."
                    className="w-full pl-12 pr-4 py-3 rounded-2xl border border-white/40 bg-white/70 backdrop-blur-md focus:border-purple-400 focus:outline-none shadow-sm"
                  />
                </div>
              </div>

              {/* Empty State */}
              {entries.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-10 h-10 text-purple-400" />
                  </div>
                  <h3 className="text-gray-700 mb-2">Start Your Journey</h3>
                  <p className="text-gray-500 text-sm mb-6">
                    Your first journal entry is just a tap away
                  </p>
                  <button
                    onClick={() => setView('write')}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full hover:shadow-lg transition-all"
                  >
                    Write Your First Entry
                  </button>
                </motion.div>
              )}

              {/* Entries List */}
              <div className="space-y-3">
                {filteredEntries.map((entry, index) => (
                  <motion.button
                    key={entry.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => {
                      setSelectedEntry(entry);
                      setView('read');
                    }}
                    className="w-full bg-white/70 backdrop-blur-md rounded-2xl p-5 border border-white/40 hover:border-purple-300 hover:shadow-lg transition-all text-left group shadow-sm"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          {entry.date.toLocaleDateString('en-US', { 
                            weekday: 'short', 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </span>
                        {entry.mood && (
                          <span className="text-lg ml-2">{entry.mood}</span>
                        )}
                      </div>
                      <span className="text-xs text-gray-400">
                        {entry.wordCount} {entry.wordCount === 1 ? 'word' : 'words'}
                      </span>
                    </div>
                    
                    {entry.prompt && (
                      <div className="text-xs text-purple-600 mb-2 italic">
                        "{entry.prompt}"
                      </div>
                    )}
                    
                    <p className="text-gray-700 line-clamp-3 group-hover:text-gray-900 transition-colors">
                      {entry.content}
                    </p>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {view === 'write' && (
            <motion.div
              key="write"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="p-6"
            >
              {/* Date */}
              <div className="flex items-center gap-2 text-gray-600 mb-4">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">
                  {new Date().toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </span>
              </div>

              {/* Mood Selection */}
              <div className="mb-4">
                <div className="text-sm text-gray-600 mb-2">How are you feeling?</div>
                <div className="flex gap-2 flex-wrap">
                  {moodEmojis.map((mood) => (
                    <button
                      key={mood.label}
                      onClick={() => setSelectedMood(selectedMood === mood.emoji ? undefined : mood.emoji)}
                      className={`px-4 py-2 rounded-full border-2 transition-all ${
                        selectedMood === mood.emoji
                          ? 'border-purple-400 bg-purple-50 scale-110 shadow-md'
                          : 'border-white/40 bg-white/70 backdrop-blur-md hover:border-purple-300 shadow-sm'
                      }`}
                    >
                      <span className="text-xl">{mood.emoji}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Prompt */}
              <div className="mb-4">
                <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-4 border border-purple-200">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2 text-sm text-purple-600">
                      <Sparkles className="w-4 h-4" />
                      Writing Prompt
                    </div>
                    <button
                      onClick={() => setShowPrompts(!showPrompts)}
                      className="text-xs text-purple-600 hover:text-purple-800 transition-colors"
                    >
                      {showPrompts ? 'Hide' : 'Change'}
                    </button>
                  </div>
                  <div className="text-purple-900">{currentPrompt}</div>
                </div>

                {/* Prompts Selection */}
                <AnimatePresence>
                  {showPrompts && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-3 space-y-2 overflow-hidden"
                    >
                      {prompts.map((prompt, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            setCurrentPrompt(prompt);
                            setShowPrompts(false);
                          }}
                          className={`w-full text-left p-3 rounded-xl text-sm transition-all ${
                            prompt === currentPrompt
                              ? 'bg-purple-100 border-2 border-purple-300'
                              : 'bg-white/60 border border-purple-100 hover:border-purple-300'
                          }`}
                        >
                          {prompt}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Writing Area */}
              <div className="mb-4">
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Start writing... Let your thoughts flow freely. There's no judgment here, only space for you to be yourself."
                  className="w-full p-5 rounded-2xl border border-purple-100 bg-white/60 focus:border-purple-400 focus:outline-none min-h-80 resize-none text-gray-800 leading-relaxed"
                  autoFocus
                />
                <div className="flex justify-between items-center mt-2 text-sm text-gray-500">
                  <span>{wordCount} {wordCount === 1 ? 'word' : 'words'}</span>
                  <span>{content.length} characters</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={handleSave}
                  disabled={!content.trim()}
                  className={`flex-1 py-4 rounded-2xl transition-all flex items-center justify-center gap-2 ${
                    content.trim()
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <Save className="w-5 h-5" />
                  Save Entry
                </button>
                <button
                  onClick={() => {
                    if (content.trim() && !confirm('Discard this entry?')) return;
                    setContent('');
                    setSelectedMood(undefined);
                    setView('list');
                  }}
                  className="px-6 py-4 rounded-2xl bg-white/60 border border-purple-100 hover:border-purple-300 transition-all"
                >
                  Cancel
                </button>
              </div>

              {/* Tips */}
              <div className="mt-6 bg-white/70 backdrop-blur-md rounded-2xl p-5 border border-white/40 shadow-sm">
                <h3 className="text-gray-700 mb-3">Journaling Tips</h3>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Write without judgment - this is your safe space</li>
                  <li>• Focus on feelings, not just events</li>
                  <li>• Be honest with yourself</li>
                  <li>• Even a few sentences can make a difference</li>
                </ul>
              </div>
            </motion.div>
          )}

          {view === 'read' && selectedEntry && (
            <motion.div
              key="read"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="p-6"
            >
              <button
                onClick={() => {
                  setView('list');
                  setSelectedEntry(null);
                }}
                className="flex items-center gap-2 text-purple-600 hover:text-purple-800 transition-colors mb-6"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to entries
              </button>

              {/* Entry Header */}
              <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-5 border border-purple-200 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">
                      {selectedEntry.date.toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  {selectedEntry.mood && (
                    <span className="text-2xl">{selectedEntry.mood}</span>
                  )}
                </div>
                {selectedEntry.prompt && (
                  <div className="text-sm text-purple-700 italic">
                    "{selectedEntry.prompt}"
                  </div>
                )}
              </div>

              {/* Entry Content */}
              <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 border border-white/40 mb-6 shadow-sm">
                <div className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                  {selectedEntry.content}
                </div>
              </div>

              {/* Entry Stats */}
              <div className="bg-white/70 backdrop-blur-md rounded-2xl p-5 border border-white/40 shadow-sm">
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>Word count: {selectedEntry.wordCount}</span>
                  <span>
                    {selectedEntry.date.toLocaleTimeString('en-US', {
                      hour: 'numeric',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}