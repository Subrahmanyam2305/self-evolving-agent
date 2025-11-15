import React from 'react';
import { motion } from 'framer-motion';
import { StarIcon, TrophyIcon } from '@heroicons/react/24/outline';

type UserProfileProps = {
  username: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  badges: Badge[];
  contributions: number;
  rank: number;
};

type Badge = {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  earned: boolean;
};

const UserProfile: React.FC<UserProfileProps> = ({
  username,
  level,
  xp,
  xpToNextLevel,
  badges,
  contributions,
  rank
}) => {
  const getBadgeColor = (rarity: Badge['rarity']) => {
    switch (rarity) {
      case 'common':
        return 'border-gray-400';
      case 'rare':
        return 'border-neon-blue';
      case 'epic':
        return 'border-neon-purple';
      case 'legendary':
        return 'border-neon-cyan';
    }
  };

  const getRarityColor = (rarity: Badge['rarity']) => {
    switch (rarity) {
      case 'common':
        return 'text-gray-400';
      case 'rare':
        return 'text-neon-blue';
      case 'epic':
        return 'text-neon-purple';
      case 'legendary':
        return 'text-neon-cyan';
    }
  };

  return (
    <div className="panel neon-border border-neon-blue">
      <div className="flex flex-col md:flex-row items-center">
        <div className="relative mb-4 md:mb-0 md:mr-6">
          <motion.div 
            className="h-24 w-24 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple flex items-center justify-center text-white text-3xl font-bold"
            whileHover={{ scale: 1.05 }}
          >
            {username.charAt(0).toUpperCase()}
          </motion.div>
          <div className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full bg-dark-card border border-neon-purple flex items-center justify-center">
            <span className="text-xs font-semibold">Lv{level}</span>
          </div>
        </div>
        
        <div className="text-center md:text-left md:flex-1">
          <h2 className="text-xl font-bold">{username}</h2>
          <p className="text-gray-400">Rank #{rank} Contributor</p>
          
          <div className="mt-3">
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>XP: {xp}/{xpToNextLevel}</span>
              <span>{Math.round((xp / xpToNextLevel) * 100)}% to Level {level + 1}</span>
            </div>
            <div className="w-full h-2 bg-dark-card rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-neon-blue to-neon-purple"
                style={{ width: `${(xp / xpToNextLevel) * 100}%` }}
              ></div>
            </div>
          </div>
          
          <div className="flex flex-wrap mt-3 gap-2">
            <div className="flex items-center text-sm text-gray-300">
              <StarIcon className="h-4 w-4 text-neon-blue mr-1" />
              <span>{contributions} Contributions</span>
            </div>
            <div className="flex items-center text-sm text-gray-300">
              <TrophyIcon className="h-4 w-4 text-neon-purple mr-1" />
              <span>{badges.filter(b => b.earned).length} Badges</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-6">
        <h3 className="text-lg font-medium mb-3">Badges & Achievements</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {badges.map((badge) => (
            <motion.div
              key={badge.id}
              className={`panel bg-dark text-center relative ${badge.earned ? '' : 'opacity-50'}`}
              whileHover={{ scale: badge.earned ? 1.05 : 1 }}
            >
              <div className={`h-12 w-12 mx-auto rounded-full border-2 ${getBadgeColor(badge.rarity)} flex items-center justify-center mb-2`}>
                <span className="text-lg">{badge.icon}</span>
              </div>
              <p className="font-medium text-sm">{badge.name}</p>
              <p className={`text-xs ${getRarityColor(badge.rarity)}`}>{badge.rarity}</p>
              {!badge.earned && (
                <div className="absolute inset-0 bg-dark-card bg-opacity-80 rounded-lg flex items-center justify-center">
                  <span className="text-xs text-gray-400">Locked</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
