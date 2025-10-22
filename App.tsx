
import React, { useState, useCallback } from 'react';
import { Profile } from './types';
import ProfileCard from './components/ProfileCard';
import ProfileForm from './components/ProfileForm';
import Button from './components/Button';
import { PlusIcon } from './components/icons/PlusIcon';

const App: React.FC = () => {
  const [profiles, setProfiles] = useState<Profile[]>([
    {
      id: '1',
      name: 'Jane Doe',
      address: '123 Maple Street, Anytown, USA 12345',
    },
    {
      id: '2',
      name: 'John Smith',
      address: '456 Oak Avenue, Sometown, USA 67890',
    },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProfile, setEditingProfile] = useState<Profile | null>(null);

  const handleAddEntryClick = useCallback(() => {
    setEditingProfile(null);
    setIsModalOpen(true);
  }, []);

  const handleEditClick = useCallback((profile: Profile) => {
    setEditingProfile(profile);
    setIsModalOpen(true);
  }, []);
  
  const handleDeleteClick = useCallback((profileId: string) => {
    setProfiles(prevProfiles => prevProfiles.filter(p => p.id !== profileId));
  }, []);

  const handleSaveProfile = useCallback((profileData: Omit<Profile, 'id'>) => {
    if (editingProfile) {
      // Update existing profile
      setProfiles(prevProfiles => 
        prevProfiles.map(p => 
          p.id === editingProfile.id ? { ...p, ...profileData } : p
        )
      );
    } else {
      // Add new profile
      const newProfile: Profile = {
        id: new Date().toISOString(),
        ...profileData,
      };
      setProfiles(prevProfiles => [newProfile, ...prevProfiles]);
    }
    setIsModalOpen(false);
    setEditingProfile(null);
  }, [editingProfile]);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setEditingProfile(null);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans">
      <header className="bg-white dark:bg-slate-950 shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Profile Manager</h1>
          <Button onClick={handleAddEntryClick}>
            <PlusIcon className="w-5 h-5 mr-2" />
            Add Entry
          </Button>
        </div>
      </header>
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {profiles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {profiles.map(profile => (
              <ProfileCard 
                key={profile.id} 
                profile={profile} 
                onEdit={handleEditClick} 
                onDelete={handleDeleteClick} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 px-6 bg-white dark:bg-slate-800 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-300">No Profiles Yet</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2 mb-4">Click "Add Entry" to create your first profile.</p>
            <Button onClick={handleAddEntryClick} variant="secondary">
              <PlusIcon className="w-5 h-5 mr-2" />
              Create First Entry
            </Button>
          </div>
        )}
      </main>

      {isModalOpen && (
        <ProfileForm 
          profile={editingProfile} 
          onSave={handleSaveProfile} 
          onClose={closeModal} 
        />
      )}
    </div>
  );
};

export default App;
