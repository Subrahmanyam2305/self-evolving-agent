import React, { useState } from 'react';
import Head from 'next/head';
import MainLayout from '@/components/layout/MainLayout';
import { Dialog, Transition } from '@headlessui/react';
import { XMarkIcon, DocumentTextIcon, ClockIcon, CurrencyDollarIcon, CheckIcon } from '@heroicons/react/24/outline';

type RequestStatus = 'Requested' | 'Collecting' | 'Training' | 'Completed';

type EvolutionRequest = {
  id: number;
  name: string;
  skillType: string;
  dataAmount: string;
  timeRemaining: string;
  rewardBudget: string;
  status: RequestStatus;
  description: string;
  reason: string;
  requirements: string[];
};

const StatusBadge = ({ status }: { status: RequestStatus }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'Requested':
        return 'bg-yellow-100 bg-opacity-20 text-yellow-300';
      case 'Collecting':
        return 'bg-blue-100 bg-opacity-20 text-blue-300';
      case 'Training':
        return 'bg-purple-100 bg-opacity-20 text-purple-300';
      case 'Completed':
        return 'bg-green-100 bg-opacity-20 text-green-300';
      default:
        return 'bg-gray-100 bg-opacity-20 text-gray-300';
    }
  };

  return (
    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor()}`}>
      {status}
    </span>
  );
};

const EvolutionRequests = () => {
  const [selectedRequest, setSelectedRequest] = useState<EvolutionRequest | null>(null);

  // Sample data
  const requests: EvolutionRequest[] = [
    {
      id: 1,
      name: 'Tamil Singing Improvement',
      skillType: 'Singing',
      dataAmount: '50 audio samples',
      timeRemaining: '3 days',
      rewardBudget: '$500',
      status: 'Collecting',
      description: 'The agent needs examples of Tamil singing with different emotions, tempos, and styles to improve its singing generation abilities in Tamil language.',
      reason: 'Current singing abilities are limited to Western styles. Users from Tamil-speaking regions have requested songs in their language.',
      requirements: [
        'Audio clips of 10-30 seconds',
        'Clear vocals with minimal background noise',
        'Variety of emotions (happy, sad, energetic)',
        'Different singing styles'
      ]
    },
    {
      id: 2,
      name: 'Emotional Speech Recognition',
      skillType: 'Emotion Detection',
      dataAmount: '100 text samples',
      timeRemaining: '5 days',
      rewardBudget: '$300',
      status: 'Requested',
      description: 'The agent needs examples of text that convey different emotions to improve its emotional intelligence and response appropriateness.',
      reason: 'Users report that agent responses often miss emotional cues in text conversations.',
      requirements: [
        'Text samples with clear emotional content',
        'Range of emotions (joy, anger, sadness, etc.)',
        'Various contexts (personal, professional)',
        'Labeled with intended emotion'
      ]
    },
    {
      id: 3,
      name: 'Weather Report Formatting',
      skillType: 'Specialized Text',
      dataAmount: '30 report samples',
      timeRemaining: '7 days',
      rewardBudget: '$250',
      status: 'Requested',
      description: 'The agent needs examples of professional weather reports to learn terminology, structure, and presentation styles.',
      reason: 'Users requesting weather information receive generic responses lacking professional meteorological formats.',
      requirements: [
        'Professional weather report samples',
        'Various climate conditions',
        'Technical terminology usage',
        'Different reporting styles (brief vs. detailed)'
      ]
    },
    {
      id: 4,
      name: 'Code Style Improvement',
      skillType: 'Coding',
      dataAmount: '200 code samples',
      timeRemaining: '2 days',
      rewardBudget: '$450',
      status: 'Training',
      description: 'The agent needs examples of well-structured, idiomatic code in Python, JavaScript, and Rust to improve its code generation abilities.',
      reason: 'Generated code works but often lacks best practices and modern idioms specific to each language.',
      requirements: [
        'Clean, well-documented code samples',
        'Following modern best practices',
        'Various complexity levels',
        'Examples of common design patterns'
      ]
    },
    {
      id: 5,
      name: 'Talking-Head-(Avatar)-Synthesis',
      skillType: 'Avatar Generation',
      dataAmount: '80 video samples',
      timeRemaining: '4 days',
      rewardBudget: '$600',
      status: 'Collecting',
      description: 'The agent needs examples of talking head avatar videos with realistic facial expressions, natural movements, and accurate lip synchronization to improve its video generation capabilities.',
      reason: 'Current avatar generation lacks realistic facial expressions and proper lip-sync. Users need high-quality avatars for various applications.',
      requirements: [
        'Video clips of 5-30 seconds with clear facial features',
        'Natural facial expressions and head movements',
        'Accurate lip synchronization with speech',
        'Various emotions and speaking styles',
        'Good lighting and minimal background noise'
      ]
    },
    {
      id: 6,
      name: 'Conversational Humor',
      skillType: 'Conversation',
      dataAmount: '150 dialogue samples',
      timeRemaining: 'Completed',
      rewardBudget: '$350',
      status: 'Completed',
      description: 'The agent needed examples of natural humor in conversations to make its interactions more engaging and human-like.',
      reason: 'User feedback indicated that agent responses were too formal and lacked conversational wit.',
      requirements: [
        'Natural dialogue with humor elements',
        'Different types of humor (puns, irony, etc.)',
        'Contextually appropriate jokes',
        'Casual conversation examples'
      ]
    }
  ];

  return (
    <MainLayout>
      <Head>
        <title>Evolution Requests - TRULY-Self-Evolving-Agent</title>
      </Head>
      
      <div>
        <h1 className="text-xl font-bold mb-4">Evolution Requests</h1>
        
        <div className="bg-gray-800 rounded-lg overflow-x-auto shadow">
          <table className="w-full min-w-full">
            <thead>
              <tr className="text-left text-gray-300 text-sm">
                <th className="px-4 py-3 border-b border-gray-700 font-medium">Request Name</th>
                <th className="px-4 py-3 border-b border-gray-700 font-medium">Skill Type</th>
                <th className="px-4 py-3 border-b border-gray-700 font-medium">Required Data</th>
                <th className="px-4 py-3 border-b border-gray-700 font-medium">Time Remaining</th>
                <th className="px-4 py-3 border-b border-gray-700 font-medium">Reward Budget</th>
                <th className="px-4 py-3 border-b border-gray-700 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {requests.map((request) => (
                <tr 
                  key={request.id}
                  className="hover:bg-gray-700 cursor-pointer transition-colors"
                  onClick={() => setSelectedRequest(request)}
                >
                  <td className="px-4 py-3 border-b border-gray-700 font-medium">{request.name}</td>
                  <td className="px-4 py-3 border-b border-gray-700">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 bg-opacity-20 text-blue-300">
                      {request.skillType}
                    </span>
                  </td>
                  <td className="px-4 py-3 border-b border-gray-700">{request.dataAmount}</td>
                  <td className="px-4 py-3 border-b border-gray-700">{request.timeRemaining}</td>
                  <td className="px-4 py-3 border-b border-gray-700">{request.rewardBudget}</td>
                  <td className="px-4 py-3 border-b border-gray-700">
                    <StatusBadge status={request.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Request Details Modal */}
      <Transition show={selectedRequest !== null} as={React.Fragment}>
        <Dialog
          as="div"
          className="fixed inset-0 z-10 overflow-y-auto"
          onClose={() => setSelectedRequest(null)}
        >
          <div className="min-h-screen px-4 text-center">
            <Dialog.Overlay className="fixed inset-0 bg-black opacity-70" />

            {/* This element is to trick the browser into centering the modal contents. */}
            <span className="inline-block h-screen align-middle" aria-hidden="true">
              &#8203;
            </span>

            <Transition.Child
              as={React.Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <div className="inline-block w-full max-w-2xl p-5 my-8 overflow-hidden text-left align-middle transition-all transform bg-gray-800 rounded-lg shadow-xl">
                <div className="flex justify-between items-start">
                  <Dialog.Title as="h3" className="text-lg font-semibold leading-6 text-white">
                    {selectedRequest?.name}
                  </Dialog.Title>
                  <button
                    type="button"
                    className="text-gray-400 hover:text-white bg-gray-700 rounded-full p-1"
                    onClick={() => setSelectedRequest(null)}
                  >
                    <XMarkIcon className="h-4 w-4" />
                  </button>
                </div>
                
                {selectedRequest && (
                  <div className="mt-4">
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 bg-opacity-20 text-blue-300">
                        {selectedRequest.skillType}
                      </span>
                      <StatusBadge status={selectedRequest.status} />
                    </div>
                    
                    <p className="text-gray-300 text-sm mb-4">{selectedRequest.description}</p>
                    
                    <div className="bg-gray-900 rounded p-3 mb-4 border border-blue-500 border-opacity-20">
                      <h4 className="text-sm font-medium text-blue-400 mb-2">Why the Agent Asked for This</h4>
                      <p className="text-sm text-gray-300">{selectedRequest.reason}</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
                      <div className="flex items-center bg-gray-700 p-3 rounded">
                        <DocumentTextIcon className="h-4 w-4 text-blue-400 mr-2 flex-shrink-0" />
                        <div>
                          <p className="text-xs text-gray-400">Required Data</p>
                          <p className="text-sm font-medium">{selectedRequest.dataAmount}</p>
                        </div>
                      </div>
                      <div className="flex items-center bg-gray-700 p-3 rounded">
                        <ClockIcon className="h-4 w-4 text-purple-400 mr-2 flex-shrink-0" />
                        <div>
                          <p className="text-xs text-gray-400">Time Remaining</p>
                          <p className="text-sm font-medium">{selectedRequest.timeRemaining}</p>
                        </div>
                      </div>
                      <div className="flex items-center bg-gray-700 p-3 rounded">
                        <CurrencyDollarIcon className="h-4 w-4 text-green-400 mr-2 flex-shrink-0" />
                        <div>
                          <p className="text-xs text-gray-400">Reward Budget</p>
                          <p className="text-sm font-medium">{selectedRequest.rewardBudget}</p>
                        </div>
                      </div>
                    </div>
                    
                    <h4 className="text-sm font-semibold mb-2">Requirements Checklist:</h4>
                    <ul className="mb-5 space-y-2 bg-gray-700 p-3 rounded text-sm">
                      {selectedRequest.requirements.map((req, index) => (
                        <li key={index} className="flex items-start">
                          <CheckIcon className="h-4 w-4 text-green-400 mr-2 flex-shrink-0" />
                          <span className="text-gray-300">{req}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="flex space-x-3 pt-3 border-t border-gray-700">
                      <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm font-medium transition-colors">
                        Go to Marketplace Task
                      </button>
                      <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded text-sm font-medium border border-gray-600 transition-colors">
                        Approve for Fine-tuning
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>
    </MainLayout>
  );
};

export default EvolutionRequests;
