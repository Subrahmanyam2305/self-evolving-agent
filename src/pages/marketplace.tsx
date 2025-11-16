import React, { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import MainLayout from '@/components/layout/MainLayout';
import { 
  MicrophoneIcon,
  DocumentTextIcon,
  VideoCameraIcon,
  PhotoIcon,
  FireIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

type TaskCategory = 'All' | 'Audio' | 'Text' | 'Video' | 'Image';
type TaskPriority = 'All' | 'High' | 'Medium' | 'Low';

type TaskItem = {
  id: number;
  title: string;
  category: Exclude<TaskCategory, 'All'>;
  reward: string;
  submissionsNeeded: number;
  submissionsSoFar: number;
  priority: Exclude<TaskPriority, 'All'>;
  isUrgent: boolean;
  isNew: boolean;
};

const TaskCard = ({ task }: { task: TaskItem }) => {
  const router = useRouter();
  
  const getProgressColor = () => {
    const progress = task.submissionsSoFar / task.submissionsNeeded;
    if (progress < 0.3) return 'bg-red-500';
    if (progress < 0.7) return 'bg-yellow-500';
    return 'bg-green-500';
  };
  
  const getCategoryIcon = () => {
    switch (task.category) {
      case 'Audio':
        return <MicrophoneIcon className="h-5 w-5" />;
      case 'Text':
        return <DocumentTextIcon className="h-5 w-5" />;
      case 'Video':
        return <VideoCameraIcon className="h-5 w-5" />;
      case 'Image':
        return <PhotoIcon className="h-5 w-5" />;
      default:
        return <DocumentTextIcon className="h-5 w-5" />;
    }
  };
  
  const handleSubmit = () => {
    if (task.title === "Talking-Head-(Avatar)-Synthesis") {
      router.push('/datasets');
    }
  };
  
  return (
    <div className="panel neon-border border-neon-blue hover:border-opacity-100 transition-all duration-300">
      <div className="flex justify-between items-start mb-3">
        <span className={`badge badge-${task.category === 'Audio' ? 'blue' : task.category === 'Text' ? 'purple' : task.category === 'Video' ? 'cyan' : 'green'} flex items-center gap-1`}>
          {getCategoryIcon()}
          {task.category}
        </span>
        <div className="flex space-x-2">
          {task.isUrgent && (
            <span className="badge bg-red-500 bg-opacity-20 text-red-500 flex items-center gap-1">
              <FireIcon className="h-3 w-3" /> Urgent
            </span>
          )}
          {task.isNew && (
            <span className="badge bg-green-500 bg-opacity-20 text-green-500">New</span>
          )}
        </div>
      </div>
      
      <h3 className="text-lg font-medium text-white mb-3">{task.title}</h3>
      
      <div className="mb-4">
        <div className="flex justify-between text-xs text-gray-400 mb-1">
          <span>Progress</span>
          <span>{task.submissionsSoFar} / {task.submissionsNeeded}</span>
        </div>
        <div className="w-full h-2 bg-dark-card rounded-full overflow-hidden">
          <div 
            className={`h-full ${getProgressColor()}`}
            style={{ width: `${(task.submissionsSoFar / task.submissionsNeeded) * 100}%` }}
          ></div>
        </div>
      </div>
      
        <div className="flex justify-between items-center">
          <div>
            <p className="text-xs text-gray-400">Reward per submission</p>
            <p className="text-lg font-semibold text-white">{task.reward}</p>
          </div>
          <button className="btn-primary" onClick={handleSubmit}>View & Submit</button>
        </div>
    </div>
  );
};

const Marketplace = () => {
  const [categoryFilter, setCategoryFilter] = useState<TaskCategory>('All');
  const [priorityFilter, setPriorityFilter] = useState<TaskPriority>('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Sample data
  const tasks: TaskItem[] = [
    {
      id: 1,
      title: "Talking-Head-(Avatar)-Synthesis",
      category: "Video",
      reward: "Max $10",
      submissionsNeeded: 100,
      submissionsSoFar: 22,
      priority: "High",
      isUrgent: true,
      isNew: true
    },
    {
      id: 2,
      title: "Record yourself singing 10 seconds in Tamil",
      category: "Audio",
      reward: "$5",
      submissionsNeeded: 50,
      submissionsSoFar: 12,
      priority: "High",
      isUrgent: true,
      isNew: false
    },
    {
      id: 3,
      title: "Write 5 examples of emotional text messages",
      category: "Text",
      reward: "$3",
      submissionsNeeded: 100,
      submissionsSoFar: 45,
      priority: "Medium",
      isUrgent: false,
      isNew: true
    },
    {
      id: 4,
      title: "Record a 15-second weather report video",
      category: "Video",
      reward: "$8",
      submissionsNeeded: 30,
      submissionsSoFar: 5,
      priority: "Low",
      isUrgent: false,
      isNew: true
    },
    {
      id: 5,
      title: "Provide code examples in Python for data analysis",
      category: "Text",
      reward: "$10",
      submissionsNeeded: 20,
      submissionsSoFar: 18,
      priority: "Medium",
      isUrgent: true,
      isNew: false
    },
    {
      id: 6,
      title: "Submit images of weather conditions (sunny, rainy, etc.)",
      category: "Image",
      reward: "$4",
      submissionsNeeded: 40,
      submissionsSoFar: 10,
      priority: "Low",
      isUrgent: false,
      isNew: false
    },
    {
      id: 7,
      title: "Record different voice emotions (happy, sad, angry)",
      category: "Audio",
      reward: "$6",
      submissionsNeeded: 60,
      submissionsSoFar: 30,
      priority: "High",
      isUrgent: false,
      isNew: false
    }
  ];
  
  const filteredTasks = tasks.filter(task => {
    const matchesCategory = categoryFilter === 'All' || task.category === categoryFilter;
    const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesPriority && matchesSearch;
  });
  
  return (
    <MainLayout>
      <Head>
        <title>Human Tasks Marketplace - TRULY-Self-Evolving-Agent</title>
      </Head>
      
      <div className="ml-20 md:ml-64">
        <h1 className="text-2xl font-bold mb-6">Human Tasks Marketplace</h1>
        
        {/* Filters */}
        <div className="panel neon-border border-neon-purple mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm text-gray-400 mb-1">Search</label>
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-dark-card border border-gray-700 rounded-lg py-2 px-3 focus:outline-none focus:border-neon-blue text-white"
              />
            </div>
            
            {/* Category Filter */}
            <div>
              <label className="block text-sm text-gray-400 mb-1">Category</label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as TaskCategory)}
                className="w-full bg-dark-card border border-gray-700 rounded-lg py-2 px-3 focus:outline-none focus:border-neon-blue text-white appearance-none"
              >
                <option value="All">All Categories</option>
                <option value="Audio">Audio</option>
                <option value="Text">Text</option>
                <option value="Video">Video</option>
                <option value="Image">Image</option>
              </select>
            </div>
            
            {/* Priority Filter */}
            <div>
              <label className="block text-sm text-gray-400 mb-1">Priority</label>
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value as TaskPriority)}
                className="w-full bg-dark-card border border-gray-700 rounded-lg py-2 px-3 focus:outline-none focus:border-neon-blue text-white appearance-none"
              >
                <option value="All">All Priorities</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
          </div>
          
          <div className="flex justify-between items-center mt-4">
            <p className="text-sm text-gray-400">{filteredTasks.length} tasks found</p>
            <button className="btn-secondary flex items-center gap-1 text-sm">
              <ArrowPathIcon className="h-4 w-4" /> Refresh
            </button>
          </div>
        </div>
        
        {/* Task Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredTasks.map(task => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default Marketplace;
