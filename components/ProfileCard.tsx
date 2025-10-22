
import React from 'react';
import { Profile } from '../types';
import Button from './Button';
import { PencilIcon } from './icons/PencilIcon';
import { TrashIcon } from './icons/TrashIcon';

interface ProfileCardProps {
  profile: Profile;
  onEdit: (profile: Profile) => void;
  onDelete: (id: string) => void;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ profile, onEdit, onDelete }) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 ease-in-out flex flex-col">
      <div className="p-6 flex-grow">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">{profile.name}</h2>
        <p className="text-slate-600 dark:text-slate-400">{profile.address}</p>
      </div>
      <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700 flex justify-end items-center gap-3">
        <Button variant="secondary" onClick={() => onEdit(profile)}>
          <PencilIcon className="w-4 h-4 mr-2" /> Edit
        </Button>
        <Button variant="danger" onClick={() => onDelete(profile.id)}>
          <TrashIcon className="w-4 h-4 mr-2" /> Delete
        </Button>
      </div>
    </div>
  );
};

export default ProfileCard;
