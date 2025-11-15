import React, { useState } from 'react';
import Head from 'next/head';
import MainLayout from '@/components/layout/MainLayout';
import { CloudArrowUpIcon, TagIcon, DocumentDuplicateIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

type Dataset = {
  id: number;
  name: string;
  type: 'Audio' | 'Text' | 'Video' | 'Image';
  size: string;
  usedFor: string;
  finetuningRunId: string;
  status: 'Uploaded' | 'Processing' | 'Ready' | 'In Use' | 'Archived';
};

const DatasetUploadPage = () => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedDataType, setSelectedDataType] = useState<'Audio' | 'Text' | 'Video' | 'Image'>('Text');
  const [uploadedDatasets, setUploadedDatasets] = useState<Dataset[]>([
    {
      id: 1,
      name: 'Tamil Song Collection',
      type: 'Audio',
      size: '120 MB',
      usedFor: 'Singing',
      finetuningRunId: 'FT-2023-11-01',
      status: 'Ready'
    },
    {
      id: 2,
      name: 'Emotional Text Corpus',
      type: 'Text',
      size: '4.3 MB',
      usedFor: 'Emotion Detection',
      finetuningRunId: 'FT-2023-10-15',
      status: 'In Use'
    },
    {
      id: 3,
      name: 'Weather Reports Collection',
      type: 'Text',
      size: '2.1 MB',
      usedFor: 'Weather Reporting',
      finetuningRunId: '-',
      status: 'Processing'
    },
    {
      id: 4,
      name: 'Code Examples Dataset',
      type: 'Text',
      size: '15.7 MB',
      usedFor: 'Coding',
      finetuningRunId: 'FT-2023-11-05',
      status: 'Uploaded'
    },
    {
      id: 5,
      name: 'Weather Images',
      type: 'Image',
      size: '450 MB',
      usedFor: 'Weather Recognition',
      finetuningRunId: '-',
      status: 'Uploaded'
    }
  ]);

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    // Simulate file upload
    // In a real application, you would process the files here
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      alert(`${files.length} file(s) would be uploaded`);
    }
  };
  
  const getStatusColor = (status: Dataset['status']) => {
    switch (status) {
      case 'Uploaded': return 'bg-blue-500 bg-opacity-20 text-blue-500';
      case 'Processing': return 'bg-yellow-500 bg-opacity-20 text-yellow-500';
      case 'Ready': return 'bg-green-500 bg-opacity-20 text-green-500';
      case 'In Use': return 'bg-purple-500 bg-opacity-20 text-purple-500';
      case 'Archived': return 'bg-gray-500 bg-opacity-20 text-gray-500';
    }
  };

  return (
    <MainLayout>
      <Head>
        <title>Dataset Uploads - AgenTech</title>
      </Head>
      
      <div className="ml-20 md:ml-64">
        <h1 className="text-2xl font-bold mb-6">Dataset Uploads</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Upload Panel */}
          <div className="lg:col-span-2">
            <div className="panel neon-border border-neon-blue">
              <h2 className="text-xl font-semibold mb-4">Upload Dataset</h2>
              
              {/* Drag and Drop Area */}
              <div 
                className={`border-2 border-dashed rounded-lg p-8 text-center ${
                  dragActive ? 'border-neon-blue bg-dark-card' : 'border-gray-600'
                } transition-all duration-200 mb-6`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <CloudArrowUpIcon className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                <p className="text-gray-300 mb-2">Drag and drop files here</p>
                <p className="text-gray-400 text-sm mb-4">or</p>
                <label className="btn-primary cursor-pointer">
                  Browse Files
                  <input type="file" className="hidden" multiple />
                </label>
              </div>
              
              {/* Data Type Selection */}
              <div className="mb-4">
                <label className="block text-sm text-gray-400 mb-2">Data Type</label>
                <div className="grid grid-cols-4 gap-2">
                  {['Audio', 'Text', 'Video', 'Image'].map((type) => (
                    <button
                      key={type}
                      className={`py-2 px-4 rounded-lg text-center ${
                        selectedDataType === type
                          ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white'
                          : 'bg-dark-card text-gray-300'
                      }`}
                      onClick={() => setSelectedDataType(type as any)}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Metadata */}
              <div className="mb-4">
                <label className="block text-sm text-gray-400 mb-2">Dataset Name</label>
                <input 
                  type="text" 
                  className="w-full bg-dark-card border border-gray-700 rounded-lg py-2 px-3 focus:outline-none focus:border-neon-blue text-white"
                  placeholder="Enter dataset name" 
                />
              </div>
              
              <div className="mb-4">
                <label className="block text-sm text-gray-400 mb-2">Tags</label>
                <div className="flex items-center">
                  <TagIcon className="h-5 w-5 text-gray-400 mr-2" />
                  <input 
                    type="text" 
                    className="w-full bg-dark-card border border-gray-700 rounded-lg py-2 px-3 focus:outline-none focus:border-neon-blue text-white"
                    placeholder="Add tags (comma separated)" 
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <label className="block text-sm text-gray-400 mb-2">License Terms</label>
                <select
                  className="w-full bg-dark-card border border-gray-700 rounded-lg py-2 px-3 focus:outline-none focus:border-neon-blue text-white"
                >
                  <option>CC-BY 4.0</option>
                  <option>CC-BY-SA 4.0</option>
                  <option>MIT</option>
                  <option>Apache 2.0</option>
                  <option>Private (Team Only)</option>
                </select>
              </div>
              
              <button className="btn-primary w-full">Submit Dataset to Agent</button>
            </div>
          </div>
          
          {/* Datasets List */}
          <div className="lg:col-span-3">
            <div className="panel neon-border border-neon-purple overflow-x-auto">
              <h2 className="text-xl font-semibold mb-4">Uploaded Datasets</h2>
              
              <table className="w-full">
                <thead>
                  <tr className="text-left">
                    <th className="px-4 py-3 border-b border-gray-700">Dataset Name</th>
                    <th className="px-4 py-3 border-b border-gray-700">Type</th>
                    <th className="px-4 py-3 border-b border-gray-700">Size</th>
                    <th className="px-4 py-3 border-b border-gray-700">Used For</th>
                    <th className="px-4 py-3 border-b border-gray-700">Run ID</th>
                    <th className="px-4 py-3 border-b border-gray-700">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {uploadedDatasets.map((dataset) => (
                    <tr key={dataset.id} className="hover:bg-dark-card">
                      <td className="px-4 py-3 border-b border-gray-700 flex items-center">
                        <DocumentDuplicateIcon className="h-5 w-5 text-gray-400 mr-2" />
                        {dataset.name}
                      </td>
                      <td className="px-4 py-3 border-b border-gray-700">
                        <span className="badge badge-blue">{dataset.type}</span>
                      </td>
                      <td className="px-4 py-3 border-b border-gray-700">{dataset.size}</td>
                      <td className="px-4 py-3 border-b border-gray-700">{dataset.usedFor}</td>
                      <td className="px-4 py-3 border-b border-gray-700">{dataset.finetuningRunId}</td>
                      <td className="px-4 py-3 border-b border-gray-700">
                        <span className={`badge ${getStatusColor(dataset.status)}`}>
                          {dataset.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default DatasetUploadPage;
