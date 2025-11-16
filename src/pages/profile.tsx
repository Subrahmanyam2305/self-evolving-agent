import React from 'react';
import Head from 'next/head';
import MainLayout from '@/components/layout/MainLayout';
import UserProfile from '@/components/gamification/UserProfile';
import Achievements from '@/components/gamification/Achievements';
import Leaderboard from '@/components/gamification/Leaderboard';

const ProfilePage = () => {
  // Sample user data
  const userData = {
    username: 'User123',
    level: 25,
    xp: 4250,
    xpToNextLevel: 5000,
    badges: [
      {
        id: 'b1',
        name: 'Early Adopter',
        description: 'Joined during the beta phase',
        icon: '🚀',
        rarity: 'rare' as const,
        earned: true
      },
      {
        id: 'b2',
        name: 'Data Scientist',
        description: 'Contributed 50+ high-quality samples',
        icon: '📊',
        rarity: 'epic' as const,
        earned: true
      },
      {
        id: 'b3',
        name: 'Voice Master',
        description: 'Top contributor in audio samples',
        icon: '🎤',
        rarity: 'rare' as const,
        earned: true
      },
      {
        id: 'b4',
        name: 'Agent Enhancer',
        description: 'Helped improve agent capabilities',
        icon: '🧠',
        rarity: 'epic' as const,
        earned: false
      },
      {
        id: 'b5',
        name: 'Polyglot',
        description: 'Contributed in 5+ languages',
        icon: '🌐',
        rarity: 'legendary' as const,
        earned: false
      },
      {
        id: 'b6',
        name: 'Weather Expert',
        description: 'Top contributor in weather reports',
        icon: '☁️',
        rarity: 'common' as const,
        earned: true
      },
      {
        id: 'b7',
        name: 'Code Ninja',
        description: 'Provided 100+ code samples',
        icon: '💻',
        rarity: 'legendary' as const,
        earned: false
      },
      {
        id: 'b8',
        name: 'Community Guide',
        description: 'Helped 25+ new contributors',
        icon: '👋',
        rarity: 'common' as const,
        earned: true
      }
    ],
    contributions: 62,
    rank: 7
  };

  // Sample achievements
  const achievements = [
    {
      id: 'a1',
      name: 'Data Pioneer',
      description: 'Submit your first 10 data samples',
      icon: '📈',
      progress: 10,
      total: 10,
      completed: true,
      xpReward: 100,
      category: 'contribution' as const
    },
    {
      id: 'a2',
      name: 'Tamil Voice Contributor',
      description: 'Submit 25 Tamil language audio samples',
      icon: '🎵',
      progress: 18,
      total: 25,
      completed: false,
      xpReward: 250,
      category: 'skill' as const
    },
    {
      id: 'a3',
      name: 'Emotional Intelligence',
      description: 'Provide 50 examples of emotional text',
      icon: '😊',
      progress: 35,
      total: 50,
      completed: false,
      xpReward: 300,
      category: 'skill' as const
    },
    {
      id: 'a4',
      name: 'Weather Reporter',
      description: 'Submit 15 weather report examples',
      icon: '☁️',
      progress: 15,
      total: 15,
      completed: true,
      xpReward: 150,
      category: 'contribution' as const
    },
    {
      id: 'a5',
      name: 'Community Helper',
      description: 'Assist 5 new contributors with their submissions',
      icon: '🤝',
      progress: 3,
      total: 5,
      completed: false,
      xpReward: 200,
      category: 'community' as const
    },
    {
      id: 'a6',
      name: 'Agent Evolution Partner',
      description: 'Contribute to 3 successful agent upgrades',
      icon: '🧠',
      progress: 2,
      total: 3,
      completed: false,
      xpReward: 500,
      category: 'special' as const
    }
  ];

  return (
    <MainLayout>
      <Head>
        <title>User Profile - TRULY-Self-Evolving-Agent</title>
      </Head>
      
      <div className="ml-20 md:ml-64">
        <h1 className="text-2xl font-bold mb-6">Your Profile</h1>
        
        <div className="mb-8">
          <UserProfile 
            username={userData.username}
            level={userData.level}
            xp={userData.xp}
            xpToNextLevel={userData.xpToNextLevel}
            badges={userData.badges}
            contributions={userData.contributions}
            rank={userData.rank}
          />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div>
            <Achievements achievements={achievements} />
          </div>
          
          <div>
            <Leaderboard timeframe="weekly" currentUserId="7" />
          </div>
        </div>
        
        <div className="panel neon-border border-neon-purple mb-8">
          <h3 className="text-lg font-semibold mb-4">Recent Contributions</h3>
          
          <div className="space-y-4">
            <div className="panel bg-dark flex justify-between items-center">
              <div className="flex items-center">
                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple flex items-center justify-center text-white mr-3">
                  🎵
                </div>
                <div>
                  <p className="font-medium">Tamil Singing Example #18</p>
                  <p className="text-xs text-gray-400">Submitted 2 days ago</p>
                </div>
              </div>
              <div className="text-right">
                <span className="badge badge-blue">Audio</span>
                <p className="text-sm text-green-500 mt-1">+25 XP</p>
              </div>
            </div>
            
            <div className="panel bg-dark flex justify-between items-center">
              <div className="flex items-center">
                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple flex items-center justify-center text-white mr-3">
                  ☁️
                </div>
                <div>
                  <p className="font-medium">Weather Report Example #15</p>
                  <p className="text-xs text-gray-400">Submitted 5 days ago</p>
                </div>
              </div>
              <div className="text-right">
                <span className="badge badge-purple">Text</span>
                <p className="text-sm text-green-500 mt-1">+15 XP</p>
              </div>
            </div>
            
            <div className="panel bg-dark flex justify-between items-center">
              <div className="flex items-center">
                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple flex items-center justify-center text-white mr-3">
                  😊
                </div>
                <div>
                  <p className="font-medium">Emotional Text Samples (Batch)</p>
                  <p className="text-xs text-gray-400">Submitted 1 week ago</p>
                </div>
              </div>
              <div className="text-right">
                <span className="badge badge-purple">Text</span>
                <p className="text-sm text-green-500 mt-1">+75 XP</p>
              </div>
            </div>
          </div>
          
          <div className="mt-4 text-center">
            <button className="btn-secondary text-sm">View All Contributions</button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default ProfilePage;
