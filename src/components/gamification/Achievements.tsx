import React, { useState } from 'react';
import { motion } from 'framer-motion';

type Achievement = {
  id: string;
  name: string;
  description: string;
  icon: string;
  progress: number;
  total: number;
  completed: boolean;
  xpReward: number;
  category: 'contribution' | 'skill' | 'community' | 'special';
};

type AchievementsProps = {
  achievements: Achievement[];
  onViewDetails?: (achievement: Achievement) => void;
};

const Achievements: React.FC<AchievementsProps> = ({ achievements, onViewDetails }) => {
  const [filter, setFilter] = useState<Achievement['category'] | 'all'>('all');
  const [showCompleted, setShowCompleted] = useState(true);
  
  const filteredAchievements = achievements.filter(achievement => {
    if (!showCompleted && achievement.completed) return false;
    if (filter === 'all') return true;
    return achievement.category === filter;
  });

  const categoryLabels = {
    contribution: 'Contribution',
    skill: 'Skill',
    community: 'Community',
    special: 'Special'
  };

  return (
    <div className="panel neon-border border-neon-blue">
      <h3 className="text-lg font-semibold mb-4">Achievements & Quests</h3>
      
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1 rounded-lg text-sm ${
            filter === 'all' 
              ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white' 
              : 'bg-dark-card text-gray-400'
          }`}
        >
          All
        </button>
        
        {(Object.keys(categoryLabels) as Array<keyof typeof categoryLabels>).map(category => (
          <button
            key={category}
            onClick={() => setFilter(category)}
            className={`px-3 py-1 rounded-lg text-sm ${
              filter === category 
                ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white' 
                : 'bg-dark-card text-gray-400'
            }`}
          >
            {categoryLabels[category]}
          </button>
        ))}
        
        <div className="ml-auto flex items-center">
          <input
            type="checkbox"
            id="show-completed"
            checked={showCompleted}
            onChange={() => setShowCompleted(!showCompleted)}
            className="mr-2"
          />
          <label htmlFor="show-completed" className="text-sm text-gray-400">
            Show Completed
          </label>
        </div>
      </div>
      
      <div className="space-y-4">
        {filteredAchievements.length > 0 ? (
          filteredAchievements.map(achievement => (
            <motion.div
              key={achievement.id}
              className="panel bg-dark"
              whileHover={{ scale: 1.02 }}
              onClick={() => onViewDetails && onViewDetails(achievement)}
            >
              <div className="flex items-start">
                <div className="h-10 w-10 rounded-full bg-dark-card flex items-center justify-center text-lg mr-3">
                  {achievement.icon}
                </div>
                
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-medium">{achievement.name}</h4>
                      <p className="text-sm text-gray-400">{achievement.description}</p>
                    </div>
                    
                    <div className="text-right">
                      <span className="badge badge-purple">+{achievement.xpReward} XP</span>
                      <p className="text-xs text-gray-400 mt-1">{categoryLabels[achievement.category]}</p>
                    </div>
                  </div>
                  
                  <div className="mt-2">
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>Progress</span>
                      <span>{achievement.progress} / {achievement.total}</span>
                    </div>
                    <div className="w-full h-2 bg-dark-card rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${
                          achievement.completed 
                            ? 'bg-gradient-to-r from-green-500 to-green-400' 
                            : 'bg-gradient-to-r from-neon-blue to-neon-purple'
                        }`}
                        style={{ width: `${(achievement.progress / achievement.total) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-8 text-gray-400">
            <p>No achievements match your filter criteria.</p>
          </div>
        )}
      </div>
      
      <div className="flex justify-center mt-6">
        <button className="btn-secondary">View All Achievements</button>
      </div>
    </div>
  );
};

export default Achievements;
