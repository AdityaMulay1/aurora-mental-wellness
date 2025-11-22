import { useState } from 'react';
import { ArrowLeft, User, Edit2, Camera, LogOut, ChevronRight } from 'lucide-react';

interface SettingsProps {
  onBack: () => void;
  userName: string;
  onNameChange: (name: string) => void;
}

export function Settings({ onBack, userName, onNameChange }: SettingsProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(userName);
  const [profilePicture, setProfilePicture] = useState<string>(
    localStorage.getItem('aurora-profile-picture') || ''
  );


  const handleSave = () => {
    if (newName.trim()) {
      onNameChange(newName.trim());
      setIsEditing(false);
    }
  };

  const handleProfilePictureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setProfilePicture(result);
        localStorage.setItem('aurora-profile-picture', result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCancel = () => {
    setNewName(userName);
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen p-6 pb-24">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={onBack}
          className="p-2 rounded-full bg-white border border-gray-100 text-purple-600 hover:bg-gray-50 transition-all shadow-sm"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
      </div>

      <div className="space-y-6">
        {/* Profile Section */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
              <User className="w-4 h-4 text-purple-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Profile</h2>
          </div>

          <div className="space-y-6">
            <div className="flex flex-col items-center">
              <div className="relative mb-4">
                <div className="w-24 h-24 rounded-full bg-purple-100 flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
                  {profilePicture ? (
                    <img src={profilePicture} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-10 h-10 text-purple-400" />
                  )}
                </div>
                <label className="absolute -bottom-1 -right-1 w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-purple-600 transition-all shadow-lg">
                  <Camera className="w-4 h-4 text-white" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleProfilePictureChange}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Display Name
              </label>
              {isEditing ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                    autoFocus
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={handleSave}
                      className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-xl transition-all font-medium"
                    >
                      Save
                    </button>
                    <button
                      onClick={handleCancel}
                      className="px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-xl transition-all font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <span className="text-gray-900 font-medium">{userName}</span>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="p-2 text-purple-600 hover:bg-white rounded-lg transition-all"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>



        {/* Account Section */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="space-y-4">
            <SettingItem
              icon={<LogOut className="w-5 h-5 text-red-600" />}
              title="Reset App Data"
              description="Clear all data and start fresh"
              onClick={() => {
                if (confirm('Are you sure? This will delete all your data.')) {
                  localStorage.clear();
                  window.location.reload();
                }
              }}
              isDestructive
            />
          </div>
        </div>
      </div>
    </div>
  );
}

interface SettingItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  isToggle?: boolean;
  value?: boolean;
  onChange?: (value: boolean) => void;
  onClick?: () => void;
  isDestructive?: boolean;
}

function SettingItem({ icon, title, description, isToggle, value, onChange, onClick, isDestructive }: SettingItemProps) {
  return (
    <div className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
      isDestructive 
        ? 'border-red-100 hover:border-red-200 hover:bg-red-50' 
        : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
    }`}>
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
          isDestructive ? 'bg-red-100' : 'bg-gray-100'
        }`}>
          {icon}
        </div>
        <div>
          <div className={`font-medium ${
            isDestructive ? 'text-red-900' : 'text-gray-900'
          }`}>{title}</div>
          <div className="text-sm text-gray-500">{description}</div>
        </div>
      </div>
      
      {isToggle ? (
        <button
          onClick={() => onChange?.(!value)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            value ? 'bg-purple-500' : 'bg-gray-300'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              value ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      ) : (
        <button
          onClick={onClick}
          className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}