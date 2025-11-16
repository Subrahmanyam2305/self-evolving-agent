import React from 'react';
import Head from 'next/head';
import MainLayout from '@/components/layout/MainLayout';
import { ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/outline';

const AgentNeedCard = ({
  title,
  description,
  priority
}: {
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
}) => {
  const getPriorityColor = () => {
    switch (priority) {
      case 'High':
        return 'bg-red-500 bg-opacity-20 text-red-500';
      case 'Medium':
        return 'bg-yellow-500 bg-opacity-20 text-yellow-500';
      case 'Low':
        return 'bg-green-500 bg-opacity-20 text-green-500';
      default:
        return 'bg-blue-500 bg-opacity-20 text-blue-500';
    }
  };

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 shadow">
      <div className="flex justify-between items-start">
        <h3 className="text-base font-medium">{title}</h3>
        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getPriorityColor()}`}>
          {priority} Priority
        </span>
      </div>
      <p className="mt-2 text-sm text-gray-300">{description}</p>
      <div className="mt-4">
        <button className="px-3 py-1.5 bg-gray-700 hover:bg-gray-600 text-white text-sm rounded border border-gray-600 transition-colors">
          View Task
        </button>
      </div>
    </div>
  );
};

const TimelineItem = ({
  time,
  title,
  description,
  type
}: {
  time: string;
  title: string;
  description: string;
  type: 'request' | 'training' | 'marketplace';
}) => {
  const getTypeColor = () => {
    switch (type) {
      case 'request':
        return 'border-blue-500 bg-blue-500';
      case 'training':
        return 'border-purple-500 bg-purple-500';
      case 'marketplace':
        return 'border-cyan-500 bg-cyan-500';
      default:
        return 'border-white bg-white';
    }
  };

  return (
    <div className="flex">
      <div className={`mt-1 w-2 h-2 rounded-full ${getTypeColor().split(' ')[1]}`}></div>
      <div className={`ml-3 pb-6 border-l ${getTypeColor().split(' ')[0]}`}>
        <div className="ml-3">
          <span className="block text-xs text-gray-400">{time}</span>
          <h4 className="text-sm font-medium mt-1">{title}</h4>
          <p className="text-xs text-gray-300 mt-1">{description}</p>
        </div>
      </div>
    </div>
  );
};

const AgentDashboard = () => {
  // Sample data
  const agentNeeds = [
    {
      title: 'Needs more data on: Singing (Tamil)',
      description: 'Agent needs examples of Tamil singing with different emotions and styles to improve generation.',
      priority: 'High' as const
    },
    {
      title: 'Needs training on: Talking-Head-(Avatar)-Synthesis',
      description: 'Agent needs video examples of talking head avatars with realistic facial expressions and lip synchronization.',
      priority: 'High' as const
    },
    {
      title: 'Needs training on: Emotional Speech',
      description: 'More examples of emotional speech patterns would help the agent respond more naturally.',
      priority: 'Medium' as const
    },
    {
      title: 'Needs examples of: Weather Reports',
      description: 'Professional weather reporting formats and terminology to improve forecasting abilities.',
      priority: 'Low' as const
    }
  ];

  const timelineItems = [
    {
      time: '2 hours ago',
      title: 'New Data Request Created',
      description: 'Agent requested more Tamil singing examples',
      type: 'request' as const
    },
    {
      time: '5 hours ago',
      title: 'Fine-tuning Completed',
      description: 'Agent improved emotional recognition by 15%',
      type: 'training' as const
    },
    {
      time: 'Yesterday',
      title: 'New Marketplace Submissions',
      description: '12 new Tamil singing examples submitted by users',
      type: 'marketplace' as const
    }
  ];

  return (
    <MainLayout>
      <Head>
        <title>Agent Dashboard - TRULY-Self-Evolving-Agent</title>
      </Head>
      
      <div>
        <h1 className="text-xl font-bold mb-4">Agent Dashboard</h1>
        
        {/* Agent Identity */}
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 shadow mb-6">
          <div className="flex flex-col md:flex-row items-center">
            <div className="relative">
              <div className="h-16 w-16 rounded-full bg-blue-600"></div>
              <div className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-gray-800 border border-blue-500 flex items-center justify-center">
                <span className="text-xs font-semibold">v1.2</span>
              </div>
            </div>
            
            <div className="mt-3 md:mt-0 md:ml-4 text-center md:text-left">
              <h2 className="text-lg font-semibold">TRULY-Self-Evolving-Agent Assistant</h2>
              <p className="text-sm text-gray-400 mt-1">Self-evolving AI Agent</p>
              
              <div className="flex flex-wrap mt-2 gap-2">
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-400/10 text-blue-400 ring-1 ring-inset ring-blue-400/30">Text Classification</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-purple-400/10 text-purple-400 ring-1 ring-inset ring-purple-400/30">Singing</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-cyan-400/10 text-cyan-400 ring-1 ring-inset ring-cyan-400/30">Reasoning</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-400/10 text-blue-400 ring-1 ring-inset ring-blue-400/30">Emotional Response</span>
              </div>
            </div>
            
            <div className="mt-4 md:mt-0 md:ml-auto">
              <div className="text-center">
                <p className="text-xs text-gray-400">Self-Improvement Score</p>
                <div className="mt-2 relative h-5 w-40 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-600"
                    style={{ width: '67%' }}
                  ></div>
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-medium">
                    67/100
                  </span>
                </div>
                <div className="flex justify-between mt-1 text-xs text-gray-400">
                  <span>0</span>
                  <span>100</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Agent Needs */}
        <h2 className="text-lg font-semibold mb-3">Agent Needs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {agentNeeds.map((need, index) => (
            <AgentNeedCard
              key={index}
              title={need.title}
              description={need.description}
              priority={need.priority}
            />
          ))}
        </div>
        
        {/* Activity Timeline */}
        <h2 className="text-lg font-semibold mb-3">Activity Timeline</h2>
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 shadow mb-6">
          <div className="space-y-4">
            {timelineItems.map((item, index) => (
              <TimelineItem
                key={index}
                time={item.time}
                title={item.title}
                description={item.description}
                type={item.type}
              />
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default AgentDashboard;
