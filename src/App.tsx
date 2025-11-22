import { useState, useEffect } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { MoodTracker } from './components/MoodTracker';
import { ChatBot } from './components/ChatBot';
import { BreathingExercise } from './components/BreathingExercise';
import { HabitsTracker } from './components/HabitsTracker';
import { Journal } from './components/Journal';
import { Reminders } from './components/Reminders';
import { NameInput } from './components/NameInput';
import { Welcome } from './components/Welcome';
import { Settings } from './components/Settings';
import { Home, MessageCircle, Heart, Wind, CheckSquare, BookOpen, Bell } from 'lucide-react';

type Screen = 'home' | 'mood' | 'chat' | 'breathing' | 'habits' | 'journal' | 'reminders' | 'settings';
type OnboardingStep = 'name' | 'welcome' | 'complete';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [onboardingStep, setOnboardingStep] = useState<OnboardingStep>('complete');
  const [userName, setUserName] = useState<string>('');

  useEffect(() => {
    const storedName = localStorage.getItem('aurora-user-name');
    if (storedName) {
      setUserName(storedName);
      setOnboardingStep('complete');
    } else {
      setOnboardingStep('name');
    }
  }, []);

  const handleNameSubmit = (name: string) => {
    setUserName(name);
    localStorage.setItem('aurora-user-name', name);
    setOnboardingStep('welcome');
  };

  const handleWelcomeContinue = () => {
    setOnboardingStep('complete');
  };

  const handleNameChange = (newName: string) => {
    setUserName(newName);
    localStorage.setItem('aurora-user-name', newName);
  };

  if (onboardingStep === 'name') {
    return (
      <div className="min-h-screen bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("./images/Aurora background.jpg")' }}>
        <div className="min-h-screen bg-black/40 backdrop-blur-sm">
          <NameInput onSubmit={handleNameSubmit} />
        </div>
      </div>
    );
  }

  if (onboardingStep === 'welcome') {
    return (
      <div className="min-h-screen bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("./images/Aurora background.jpg")' }}>
        <div className="min-h-screen bg-black/40 backdrop-blur-sm">
          <Welcome name={userName} onContinue={handleWelcomeContinue} />
        </div>
      </div>
    );
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen onNavigate={setCurrentScreen} userName={userName} />;
      case 'mood':
        return <MoodTracker onBack={() => setCurrentScreen('home')} />;
      case 'chat':
        return <ChatBot onBack={() => setCurrentScreen('home')} />;
      case 'breathing':
        return <BreathingExercise onBack={() => setCurrentScreen('home')} />;
      case 'habits':
        return <HabitsTracker onBack={() => setCurrentScreen('home')} />;
      case 'journal':
        return <Journal onBack={() => setCurrentScreen('home')} />;
      case 'reminders':
        return <Reminders onBack={() => setCurrentScreen('home')} />;
      case 'settings':
        return <Settings onBack={() => setCurrentScreen('home')} userName={userName} onNameChange={handleNameChange} />;
      default:
        return <HomeScreen onNavigate={setCurrentScreen} userName={userName} />;
    }
  };

  return (
    <div className="min-h-screen bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("./images/Aurora background.jpg")' }}>
      <div className="min-h-screen bg-black/20">
        {/* Mobile App Container */}
        <div className="max-w-md mx-auto min-h-screen bg-white/20 backdrop-blur-md shadow-2xl relative border-x border-white/20">
          {/* Main Content */}
          <div className="pb-20">
            {renderScreen()}
          </div>

          {/* Bottom Navigation */}
        {currentScreen === 'home' && (
          <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/60 backdrop-blur-md border-t border-white/30 px-2 py-3 shadow-lg">
            <div className="flex justify-around items-center">
              <NavButton
                icon={<Home className="w-5 h-5" />}
                label="Home"
                active={currentScreen === 'home'}
                onClick={() => setCurrentScreen('home')}
              />
              <NavButton
                icon={<Heart className="w-5 h-5" />}
                label="Mood"
                active={currentScreen === 'mood'}
                onClick={() => setCurrentScreen('mood')}
              />
              <NavButton
                icon={<MessageCircle className="w-5 h-5" />}
                label="Chat"
                active={currentScreen === 'chat'}
                onClick={() => setCurrentScreen('chat')}
              />
              <NavButton
                icon={<BookOpen className="w-5 h-5" />}
                label="Journal"
                active={currentScreen === 'journal'}
                onClick={() => setCurrentScreen('journal')}
              />
            </div>
          </nav>
        )}
        </div>
      </div>
    </div>
  );
}

function NavButton({ icon, label, active, onClick }: { icon: React.ReactNode; label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
        active 
          ? 'text-purple-600' 
          : 'text-gray-400 hover:text-purple-400'
      }`}
    >
      {icon}
      <span className="text-xs">{label}</span>
    </button>
  );
}