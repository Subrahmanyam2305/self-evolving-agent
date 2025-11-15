import React, { useState } from 'react';
import { 
  TrophyIcon, 
  ArrowUpIcon,
  ChevronUpIcon, 
  ChevronDownIcon 
} from '@heroicons/react/24/outline';

type LeaderboardUser = {
  id: string;
  username: string;
  avatar: string;
  level: number;
  contributions: number;
  points: number;
  rankChange: number;
  tags: string[];
};

type LeaderboardProps = {
  timeframe: 'weekly' | 'monthly' | 'allTime';
  currentUserId?: string;
};

const Leaderboard: React.FC<LeaderboardProps> = ({ 
  timeframe = 'weekly',
  currentUserId
}) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState<'weekly' | 'monthly' | 'allTime'>(timeframe);
  
  // Sample leaderboard data
  const leaderboardData: LeaderboardUser[] = [
    {
      id: '1',
      username: 'DataMaster',
      avatar: '🧠',
      level: 42,
      contributions: 156,
      points: 12450,
      rankChange: 0,
      tags: ['Audio', 'Text']
    },
    {
      id: '2',
      username: 'AIContributor',
      avatar: '🤖',
      level: 38,
      contributions: 129,
      points: 10820,
      rankChange: 2,
      tags: ['Video', 'Image']
    },
    {
      id: '3',
      username: 'TechGuru',
      avatar: '👨‍💻',
      level: 35,
      contributions: 114,
      points: 9750,
      rankChange: -1,
      tags: ['Text', 'Coding']
    },
    {
      id: '4',
      username: 'MusicMaven',
      avatar: '🎵',
      level: 33,
      contributions: 98,
      points: 8920,
      rankChange: 1,
      tags: ['Audio', 'Singing']
    },
    {
      id: '5',
      username: 'VoiceTrainer',
      avatar: '🎤',
      level: 31,
      contributions: 87,
      points: 7830,
      rankChange: -2,
      tags: ['Audio', 'Emotional Speech']
    },
    {
      id: '6',
      username: 'CodeNinja',
      avatar: '🥷',
      level: 29,
      contributions: 76,
      points: 6940,
      rankChange: 0,
      tags: ['Coding', 'Text']
    },
    {
      id: '7',
      username: 'User123',
      avatar: '👤',
      level: 25,
      contributions: 62,
      points: 5120,
      rankChange: 5,
      tags: ['Audio', 'Weather']
    },
  ];

  const getRankChangeElement = (change: number) => {
    if (change > 0) {
      return (
        <div className="flex items-center text-green-500 text-xs">
          <ChevronUpIcon className="h-4 w-4" />
          <span>{change}</span>
        </div>
      );
    } else if (change < 0) {
      return (
        <div className="flex items-center text-red-500 text-xs">
          <ChevronDownIcon className="h-4 w-4" />
          <span>{Math.abs(change)}</span>
        </div>
      );
    } else {
      return (
        <span className="text-gray-400 text-xs">-</span>
      );
    }
  };

  const getTimeframeTitle = () => {
    switch (selectedTimeframe) {
      case 'weekly':
        return 'Weekly Leaderboard';
      case 'monthly':
        return 'Monthly Leaderboard';
      case 'allTime':
        return 'All-Time Leaderboard';
    }
  };

  return (
    <div className="panel neon-border border-neon-purple">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold flex items-center">
          <TrophyIcon className="h-5 w-5 text-neon-purple mr-2" />
          {getTimeframeTitle()}
        </h3>
        
        <div className="flex space-x-2 text-sm">
          <button
            onClick={() => setSelectedTimeframe('weekly')}
            className={`px-3 py-1 rounded-lg ${
              selectedTimeframe === 'weekly' 
                ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white' 
                : 'bg-dark-card text-gray-400'
            }`}
          >
            Weekly
          </button>
          <button
            onClick={() => setSelectedTimeframe('monthly')}
            className={`px-3 py-1 rounded-lg ${
              selectedTimeframe === 'monthly' 
                ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white' 
                : 'bg-dark-card text-gray-400'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setSelectedTimeframe('allTime')}
            className={`px-3 py-1 rounded-lg ${
              selectedTimeframe === 'allTime' 
                ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white' 
                : 'bg-dark-card text-gray-400'
            }`}
          >
            All-Time
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left">
              <th className="px-4 py-3 border-b border-gray-700">Rank</th>
              <th className="px-4 py-3 border-b border-gray-700">User</th>
              <th className="px-4 py-3 border-b border-gray-700">Level</th>
              <th className="px-4 py-3 border-b border-gray-700">Contributions</th>
              <th className="px-4 py-3 border-b border-gray-700">Points</th>
              <th className="px-4 py-3 border-b border-gray-700">Change</th>
            </tr>
          </thead>
          <tbody>
            {leaderboardData.map((user, index) => (
              <tr 
                key={user.id} 
                className={`
                  hover:bg-dark-card 
                  ${user.id === currentUserId ? 'bg-dark-card bg-opacity-50 border-l-4 border-neon-blue' : ''}
                `}
              >
                <td className="px-4 py-3 border-b border-gray-700">
                  {index < 3 ? (
                    <div className={`
                      w-8 h-8 rounded-full flex items-center justify-center text-lg font-bold
                      ${index === 0 ? 'bg-yellow-500 text-dark' : 
                        index === 1 ? 'bg-gray-400 text-dark' : 
                        'bg-amber-700 text-white'}
                    `}>
                      {index + 1}
                    </div>
                  ) : (
                    <span className="text-gray-400 font-medium">{index + 1}</span>
                  )}
                </td>
                <td className="px-4 py-3 border-b border-gray-700">
                  <div className="flex items-center">
                    <div className="h-8 w-8 rounded-full bg-dark-card flex items-center justify-center mr-3 text-lg">
                      {user.avatar}
                    </div>
                    <div>
                      <p className="font-medium">{user.username}</p>
                      <div className="flex space-x-1 mt-1">
                        {user.tags.map((tag) => (
                          <span key={tag} className="text-xs px-1.5 py-0.5 bg-dark-card rounded text-gray-400">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 border-b border-gray-700">
                  <span className="font-medium">Lv{user.level}</span>
                </td>
                <td className="px-4 py-3 border-b border-gray-700">
                  {user.contributions}
                </td>
                <td className="px-4 py-3 border-b border-gray-700">
                  <span className="font-bold text-neon-blue">{user.points.toLocaleString()}</span>
                </td>
                <td className="px-4 py-3 border-b border-gray-700">
                  {getRankChangeElement(user.rankChange)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="mt-4 text-center">
        <button className="btn-secondary text-sm">
          View Full Leaderboard
        </button>
      </div>
    </div>
  );
};

export default Leaderboard;
