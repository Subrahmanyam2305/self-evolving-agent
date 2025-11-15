import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import MainLayout from '@/components/layout/MainLayout';
import { ClockIcon, DocumentChartBarIcon, ArrowUpRightIcon, PlayIcon, VideoCameraIcon } from '@heroicons/react/24/outline';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

type TrainingRun = {
  id: string;
  skill: string;
  rewardSpent: string;
  accuracyImprovement: string;
  date: string;
};

const TrainingProgress = () => {
  const [activeVideoSection, setActiveVideoSection] = useState<'before' | 'after'>('before');
  const [isTrainingActive, setIsTrainingActive] = useState(true);
  const [trainedModel, setTrainedModel] = useState<string | null>(null);
  const [trainingProgress, setTrainingProgress] = useState(75);
  const [videoPlaying, setVideoPlaying] = useState<'before' | 'after' | null>(null);
  
  // Video placeholder URLs
  const beforeVideoUrl = '/videos/before_training.mp4'; // Placeholder - video doesn't exist yet
  const afterVideoUrl = '/videos/after_training.mp4';  // Placeholder - video doesn't exist yet

  // Simulate training progress
  useEffect(() => {
    if (isTrainingActive && trainingProgress < 100) {
      const interval = setInterval(() => {
        setTrainingProgress(prev => {
          if (prev >= 100) {
            setIsTrainingActive(false);
            clearInterval(interval);
            setTrainedModel('Avatar Generation');
            return 100;
          }
          return prev + 1;
        });
      }, 1000);
      
      return () => clearInterval(interval);
    }
  }, [isTrainingActive, trainingProgress]);
  
  // Sample data for charts
  const lossData = [
    { step: 0, loss: 0.85, accuracy: 0.45 },
    { step: 100, loss: 0.65, accuracy: 0.52 },
    { step: 200, loss: 0.52, accuracy: 0.63 },
    { step: 300, loss: 0.48, accuracy: 0.69 },
    { step: 400, loss: 0.41, accuracy: 0.75 },
    { step: 500, loss: 0.36, accuracy: 0.79 },
    { step: 600, loss: 0.32, accuracy: 0.82 },
    { step: 700, loss: 0.28, accuracy: 0.85 },
    { step: 800, loss: 0.25, accuracy: 0.87 },
    { step: 900, loss: 0.23, accuracy: 0.89 },
    { step: 1000, loss: 0.21, accuracy: 0.90 },
  ];

  const runHistory: TrainingRun[] = [
    {
      id: 'FT-2023-11-05',
      skill: 'Coding',
      rewardSpent: '$450',
      accuracyImprovement: '+15%',
      date: '2023-11-05'
    },
    {
      id: 'FT-2023-11-01',
      skill: 'Singing',
      rewardSpent: '$500',
      accuracyImprovement: '+12%',
      date: '2023-11-01'
    },
    {
      id: 'FT-2023-10-15',
      skill: 'Emotion Detection',
      rewardSpent: '$300',
      accuracyImprovement: '+8%',
      date: '2023-10-15'
    },
    {
      id: 'FT-2023-09-28',
      skill: 'Weather Reporting',
      rewardSpent: '$250',
      accuracyImprovement: '+10%',
      date: '2023-09-28'
    },
    {
      id: 'FT-2023-09-12',
      skill: 'Conversational Humor',
      rewardSpent: '$350',
      accuracyImprovement: '+20%',
      date: '2023-09-12'
    },
  ];

  return (
    <MainLayout>
      <Head>
        <title>Training Progress - AgenTech</title>
      </Head>
      
      <div className="ml-20 md:ml-64">
        <h1 className="text-2xl font-bold mb-6">Training Progress</h1>
        
        {/* Current Training Status */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 shadow h-full">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-lg font-semibold">Current Training Run</h2>
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-400/10 text-blue-400 ring-1 ring-inset ring-blue-400/30">
                  <ClockIcon className="h-3 w-3 mr-1" /> {isTrainingActive ? 'Live' : 'Complete'}
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
                <div>
                  <p className="text-xs text-gray-400">Training Run ID</p>
                  <p className="text-sm font-medium text-white">FT-{new Date().toISOString().substring(0, 10)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Dataset</p>
                  <p className="text-sm font-medium text-white">Avatar Generation Videos</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Estimated Completion</p>
                  <p className="text-sm font-medium text-white">
                    {isTrainingActive ? 
                      `${Math.ceil((100 - trainingProgress) / 5)} minutes remaining` : 
                      'Completed'
                    }
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
                <div className="bg-gray-900 p-3 rounded">
                  <p className="text-xs text-gray-400 mb-1">Loss</p>
                  <p className="text-xl font-bold text-white">0.21</p>
                  <p className="text-xs text-green-400 flex items-center">
                    <ArrowUpRightIcon className="h-3 w-3 transform rotate-45" /> -0.64 from start
                  </p>
                </div>
                <div className="bg-gray-900 p-3 rounded">
                  <p className="text-xs text-gray-400 mb-1">Accuracy</p>
                  <p className="text-xl font-bold text-white">90%</p>
                  <p className="text-xs text-green-400 flex items-center">
                    <ArrowUpRightIcon className="h-3 w-3" /> +45% from start
                  </p>
                </div>
                <div className="bg-gray-900 p-3 rounded">
                  <p className="text-xs text-gray-400 mb-1">Steps Completed</p>
                  <p className="text-xl font-bold text-white">{trainingProgress}/100</p>
                  <p className="text-xs text-blue-400">{trainingProgress}% complete</p>
                </div>
              </div>
              
              <div className="mb-4">
                <div className="flex justify-between items-center mb-1">
                  <p className="text-sm font-medium">Training Progress</p>
                  <p className="text-sm text-gray-400">{trainingProgress}%</p>
                </div>
                <div className="w-full h-2 bg-gray-900 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${isTrainingActive ? 'bg-blue-500' : 'bg-green-500'}`} 
                    style={{ width: `${trainingProgress}%` }}
                  />
                </div>
                <div className="flex justify-between mt-1 text-xs text-gray-400">
                  <span>0%</span>
                  <span>100%</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium">{trainedModel || 'Training in progress...'}</p>
                  <p className="text-xs text-gray-400">Video Avatar Generation</p>
                </div>
                <button 
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded font-medium transition-colors"
                  onClick={() => setActiveVideoSection('after')}
                >
                  View Results
                </button>
              </div>
            </div>
          </div>
          
          <div>
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 shadow h-full">
              <h2 className="text-lg font-semibold mb-4">Model Comparison</h2>
              
              <div className="mb-4">
                <div className="flex space-x-2 mb-4">
                  <button
                    className={`flex-1 py-2 px-3 text-sm font-medium rounded-lg transition-colors ${
                      activeVideoSection === 'before' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                    onClick={() => setActiveVideoSection('before')}
                  >
                    Before Training
                  </button>
                  <button
                    className={`flex-1 py-2 px-3 text-sm font-medium rounded-lg transition-colors ${
                      activeVideoSection === 'after' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                    onClick={() => setActiveVideoSection('after')}
                  >
                    After Training
                  </button>
                </div>

                {activeVideoSection === 'before' ? (
                  <div className="bg-gray-900 rounded-lg overflow-hidden">
                    <div className="aspect-w-16 aspect-h-9 relative bg-black">
                      {/* Placeholder for video - in a real app this would be an actual video player */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <VideoCameraIcon className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                          <p className="text-sm text-gray-400">Pre-training Avatar Video</p>
                          <div className="mt-3">
                            <button
                              className="inline-flex items-center px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded font-medium transition-colors"
                            >
                              <PlayIcon className="h-4 w-4 mr-1" /> Play Video
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="p-3">
                      <div className="flex justify-between items-center">
                        <p className="font-medium text-sm">Base Model</p>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-400/10 text-blue-400 ring-1 ring-inset ring-blue-400/30">
                          v1.0
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">
                        The base avatar generation model shows basic movement but lacks realistic
                        facial expressions and lip synchronization.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="bg-gray-900 rounded-lg overflow-hidden">
                    <div className="aspect-w-16 aspect-h-9 relative bg-black">
                      {/* Placeholder for video - in a real app this would be an actual video player */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <VideoCameraIcon className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                          <p className="text-sm text-gray-400">Post-training Avatar Video</p>
                          <div className="mt-3">
                            <button
                              className="inline-flex items-center px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded font-medium transition-colors"
                            >
                              <PlayIcon className="h-4 w-4 mr-1" /> Play Video
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="p-3">
                      <div className="flex justify-between items-center">
                        <p className="font-medium text-sm">Fine-tuned Model</p>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-400/10 text-green-400 ring-1 ring-inset ring-green-400/30">
                          v1.1
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">
                        The fine-tuned model shows significant improvement in facial expressions,
                        natural movement, and accurate lip synchronization.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* Charts */}
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 shadow mb-6">
          <h2 className="text-lg font-semibold mb-4">Training Metrics</h2>
          
          <div className="h-80 mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lossData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="step" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1E1E1E', borderColor: '#333', borderRadius: '0.5rem' }} 
                  labelStyle={{ color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend />
                <Line type="monotone" dataKey="loss" stroke="#3B82F6" strokeWidth={2} name="Loss" />
                <Line type="monotone" dataKey="accuracy" stroke="#8B5CF6" strokeWidth={2} name="Accuracy" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-900 p-4 rounded-lg">
              <h3 className="text-sm font-medium mb-2">Training Process</h3>
              <p className="text-sm text-gray-400">
                Fine-tuning is applied to the base model using your uploaded video data. The process involves 
                optimizing the model parameters to better match the specific characteristics of the provided data, 
                resulting in more realistic and accurate avatar movements.
              </p>
            </div>
            <div className="bg-gray-900 p-4 rounded-lg">
              <h3 className="text-sm font-medium mb-2">Performance Improvements</h3>
              <ul className="text-sm text-gray-400 space-y-1 list-disc list-inside">
                <li>45% increase in accuracy</li>
                <li>76% reduction in loss</li>
                <li>90% improvement in lip sync precision</li>
                <li>65% more natural facial expressions</li>
              </ul>
            </div>
          </div>
        </div>
        
        {/* Run History */}
        <h2 className="text-lg font-semibold mb-3">Training Run History</h2>
        <div className="bg-gray-800 border border-gray-700 rounded-lg shadow overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-300">
                <th className="px-4 py-3 border-b border-gray-700 font-medium">Run ID</th>
                <th className="px-4 py-3 border-b border-gray-700 font-medium">Skill Improved</th>
                <th className="px-4 py-3 border-b border-gray-700 font-medium">Reward Spent</th>
                <th className="px-4 py-3 border-b border-gray-700 font-medium">Accuracy Improvement</th>
                <th className="px-4 py-3 border-b border-gray-700 font-medium">Date</th>
                <th className="px-4 py-3 border-b border-gray-700 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {runHistory.map((run) => (
                <tr key={run.id} className="hover:bg-gray-700 transition-colors">
                  <td className="px-4 py-3 border-b border-gray-700">
                    <div className="flex items-center">
                      <DocumentChartBarIcon className="h-4 w-4 text-gray-400 mr-2 flex-shrink-0" />
                      {run.id}
                    </div>
                  </td>
                  <td className="px-4 py-3 border-b border-gray-700">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-400/10 text-blue-400 ring-1 ring-inset ring-blue-400/30">
                      {run.skill}
                    </span>
                  </td>
                  <td className="px-4 py-3 border-b border-gray-700">{run.rewardSpent}</td>
                  <td className="px-4 py-3 border-b border-gray-700">
                    <span className="text-green-400">{run.accuracyImprovement}</span>
                  </td>
                  <td className="px-4 py-3 border-b border-gray-700">{run.date}</td>
                  <td className="px-4 py-3 border-b border-gray-700">
                    <button className="px-2.5 py-1 bg-gray-700 hover:bg-gray-600 text-white text-xs rounded border border-gray-600 transition-colors">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
              
              {/* Add a new entry at the top for the current training run */}
              <tr className="hover:bg-gray-700 transition-colors bg-gray-750">
                <td className="px-4 py-3 border-b border-gray-700">
                  <div className="flex items-center">
                    <DocumentChartBarIcon className="h-4 w-4 text-gray-400 mr-2 flex-shrink-0" />
                    FT-{new Date().toISOString().substring(0, 10)}
                  </div>
                </td>
                <td className="px-4 py-3 border-b border-gray-700">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-400/10 text-blue-400 ring-1 ring-inset ring-blue-400/30">
                    Avatar Generation
                  </span>
                </td>
                <td className="px-4 py-3 border-b border-gray-700">$5.00</td>
                <td className="px-4 py-3 border-b border-gray-700">
                  <span className="text-green-400">{isTrainingActive ? 'In Progress' : '+45%'}</span>
                </td>
                <td className="px-4 py-3 border-b border-gray-700">{new Date().toISOString().substring(0, 10)}</td>
                <td className="px-4 py-3 border-b border-gray-700">
                  <button className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded transition-colors">
                    Current
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </MainLayout>
  );
};

export default TrainingProgress;
