import React from 'react';
import Head from 'next/head';
import MainLayout from '@/components/layout/MainLayout';
import { ClockIcon, DocumentChartBarIcon, ArrowUpRightIcon } from '@heroicons/react/24/outline';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

type TrainingRun = {
  id: string;
  skill: string;
  rewardSpent: string;
  accuracyImprovement: string;
  date: string;
};

const TrainingProgress = () => {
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
            <div className="panel neon-border border-neon-blue h-full">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-semibold">Current Training Run</h2>
                <span className="badge badge-blue flex items-center gap-1">
                  <ClockIcon className="h-4 w-4" /> Live
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <p className="text-xs text-gray-400">Training Run ID</p>
                  <p className="text-sm font-medium text-white">FT-2023-11-05</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Dataset</p>
                  <p className="text-sm font-medium text-white">Code Examples Dataset</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Estimated Completion</p>
                  <p className="text-sm font-medium text-white">2 hours remaining</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="panel bg-dark">
                  <p className="text-xs text-gray-400 mb-1">Loss</p>
                  <p className="text-2xl font-bold text-white">0.21</p>
                  <p className="text-xs text-green-500 flex items-center">
                    <ArrowUpRightIcon className="h-3 w-3 transform rotate-45" /> -0.64 from start
                  </p>
                </div>
                <div className="panel bg-dark">
                  <p className="text-xs text-gray-400 mb-1">Accuracy</p>
                  <p className="text-2xl font-bold text-white">90%</p>
                  <p className="text-xs text-green-500 flex items-center">
                    <ArrowUpRightIcon className="h-3 w-3" /> +45% from start
                  </p>
                </div>
                <div className="panel bg-dark">
                  <p className="text-xs text-gray-400 mb-1">Steps Completed</p>
                  <p className="text-2xl font-bold text-white">1000/1000</p>
                  <p className="text-xs text-blue-500">100% complete</p>
                </div>
              </div>
              
              <div className="mb-6">
                <p className="text-sm font-medium mb-2">Training Progress</p>
                <div className="w-full h-2 bg-dark-card rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-neon-blue to-neon-purple" style={{ width: '100%' }}></div>
                </div>
                <div className="flex justify-between mt-1 text-xs text-gray-400">
                  <span>0%</span>
                  <span>100%</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium">Version Comparison</p>
                  <p className="text-xs text-gray-400">v1.2 → v1.3</p>
                </div>
                <button className="btn-primary">View Details</button>
              </div>
            </div>
          </div>
          
          <div>
            <div className="panel neon-border border-neon-purple h-full">
              <h2 className="text-xl font-semibold mb-4">Training Visualizations</h2>
              
              <div className="mb-6">
                <p className="text-sm font-medium mb-2">Before vs After</p>
                <div className="space-y-4">
                  <div className="panel bg-dark">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-xs text-gray-400">Coding Style (Before)</p>
                      <span className="badge badge-blue">v1.2</span>
                    </div>
                    <pre className="text-xs bg-dark-card p-2 rounded-md overflow-x-auto">
                      <code className="text-gray-300">
{`function getData(url) {
  var xhr = new XMLHttpRequest();
  xhr.open('GET', url, true);
  xhr.onload = function() {
    if (xhr.status === 200) {
      var data = JSON.parse(xhr.responseText);
      console.log(data);
    }
  };
  xhr.send();
}`}
                      </code>
                    </pre>
                  </div>
                  
                  <div className="panel bg-dark">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-xs text-gray-400">Coding Style (After)</p>
                      <span className="badge badge-purple">v1.3</span>
                    </div>
                    <pre className="text-xs bg-dark-card p-2 rounded-md overflow-x-auto">
                      <code className="text-gray-300">
{`async function getData(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(\`HTTP error: \${response.status}\`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(\`Fetch error: \${error}\`);
  }
}`}
                      </code>
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Charts */}
        <div className="panel neon-border border-neon-blue mb-6">
          <h2 className="text-xl font-semibold mb-4">Training Metrics</h2>
          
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
                <Line type="monotone" dataKey="loss" stroke="#4FACFE" strokeWidth={2} name="Loss" />
                <Line type="monotone" dataKey="accuracy" stroke="#8B5CF6" strokeWidth={2} name="Accuracy" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        {/* Run History */}
        <h2 className="text-xl font-semibold mb-4">Run History</h2>
        <div className="panel neon-border border-neon-purple overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left">
                <th className="px-4 py-3 border-b border-gray-700">Run ID</th>
                <th className="px-4 py-3 border-b border-gray-700">Skill Improved</th>
                <th className="px-4 py-3 border-b border-gray-700">Reward Spent</th>
                <th className="px-4 py-3 border-b border-gray-700">Accuracy Improvement</th>
                <th className="px-4 py-3 border-b border-gray-700">Date</th>
                <th className="px-4 py-3 border-b border-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {runHistory.map((run) => (
                <tr key={run.id} className="hover:bg-dark-card">
                  <td className="px-4 py-3 border-b border-gray-700">
                    <div className="flex items-center">
                      <DocumentChartBarIcon className="h-5 w-5 text-gray-400 mr-2" />
                      {run.id}
                    </div>
                  </td>
                  <td className="px-4 py-3 border-b border-gray-700">
                    <span className="badge badge-blue">{run.skill}</span>
                  </td>
                  <td className="px-4 py-3 border-b border-gray-700">{run.rewardSpent}</td>
                  <td className="px-4 py-3 border-b border-gray-700">
                    <span className="text-green-500">{run.accuracyImprovement}</span>
                  </td>
                  <td className="px-4 py-3 border-b border-gray-700">{run.date}</td>
                  <td className="px-4 py-3 border-b border-gray-700">
                    <button className="btn-secondary text-sm">View Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </MainLayout>
  );
};

export default TrainingProgress;
