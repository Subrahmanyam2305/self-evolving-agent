import React, { useState, useRef, useEffect } from 'react';
import Head from 'next/head';
import MainLayout from '@/components/layout/MainLayout';
import { CloudArrowUpIcon, TagIcon, DocumentDuplicateIcon, ShieldCheckIcon, CurrencyDollarIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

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
  const [selectedDataType, setSelectedDataType] = useState<'Audio' | 'Text' | 'Video' | 'Image'>('Video');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [datasetName, setDatasetName] = useState('');
  const [walletAddress, setWalletAddress] = useState('');
  const [tags, setTags] = useState('');
  const [modelType, setModelType] = useState<'Talking-Head-(Avatar)-Synthesis' | 'Text-To-Song'>('Talking-Head-(Avatar)-Synthesis');
  const [processingState, setProcessingState] = useState<'idle' | 'uploading' | 'analyzing' | 'payment' | 'complete'>('idle');
  const [processingProgress, setProcessingProgress] = useState(0);
  const [qualityScore, setQualityScore] = useState(0);
  const [dataValue, setDataValue] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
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
    
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFileSelection(files[0]);
    }
  };
  
  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFileSelection(e.target.files[0]);
    }
  };
  
  const handleFileSelection = (file: File) => {
    setUploadedFile(file);
    
    // Auto-generate name from file if not set
    if (!datasetName) {
      setDatasetName(file.name.split('.')[0]);
    }
  };
  
  const handleSubmit = () => {
    if (!uploadedFile) {
      alert('Please upload a file first.');
      return;
    }
    
    if (!datasetName) {
      alert('Please provide a dataset name.');
      return;
    }
    
    if ((selectedDataType === 'Video' || selectedDataType === 'Audio') && !walletAddress) {
      alert('Please provide a wallet address to receive payment.');
      return;
    }
    
    // Start the upload and processing flow
    setProcessingState('uploading');
    setProcessingProgress(0);
    
    // Simulate upload progress - slower to give user more time to see the process
    const uploadInterval = setInterval(() => {
      setProcessingProgress(prev => {
        if (prev >= 100) {
          clearInterval(uploadInterval);
          simulateAnalysis();
          return 100;
        }
        return prev + 2; // Slower increment (2% instead of 5%)
      });
    }, 150); // Longer interval (150ms instead of 100ms)
  };
  
  const simulateAnalysis = () => {
    setProcessingState('analyzing');
    setProcessingProgress(0);
    
    // Simulate analysis progress - take approximately 30 seconds for the data quality check
    const analysisInterval = setInterval(() => {
      setProcessingProgress(prev => {
        if (prev >= 100) {
          clearInterval(analysisInterval);
          finishAnalysis();
          return 100;
        }
        // Even slower increment to make it take ~30 seconds
        // 100 increments × 300ms = 30,000ms = 30 seconds
        return prev + 1; // 1% increment
      });
    }, 300); // 300ms interval
  };
  
  const finishAnalysis = () => {
    // Generate a random quality score between 70-95
    const score = Math.floor(Math.random() * 25) + 70;
    setQualityScore(score);
    
    // Calculate a value based on quality score (1-10 dollars)
    const value = Math.floor((score / 100) * 10) + 1;
    setDataValue(value);
    
    setProcessingState('payment');
    
    // After a delay, transition to completion
    setTimeout(() => {
      setProcessingState('complete');
      
      // Add the new dataset to the list
      const newDataset: Dataset = {
        id: Date.now(),
        name: datasetName,
        type: selectedDataType,
        size: `${Math.floor(Math.random() * 200) + 10} MB`,
        usedFor: tags.split(',')[0] || selectedDataType,
        finetuningRunId: '-',
        status: 'Processing'
      };
      
      setUploadedDatasets(prev => [newDataset, ...prev]);
      
      // Reset the form after a delay
      setTimeout(() => {
        setUploadedFile(null);
        setDatasetName('');
        setTags('');
        setWalletAddress('');
        setProcessingState('idle');
        setProcessingProgress(0);
      }, 3000);
      
    }, 2000);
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
              
              {/* Model Type Selection */}
              <div className="mb-5">
                <label className="block text-sm text-gray-400 mb-2">Model Type</label>
                <select
                  value={modelType}
                  onChange={(e) => setModelType(e.target.value as any)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg py-2 px-3 focus:outline-none focus:border-blue-500 text-white"
                  disabled={processingState !== 'idle'}
                >
                  <option value="Talking-Head-(Avatar)-Synthesis">Talking-Head-(Avatar)-Synthesis</option>
                  <option value="Text-To-Song">Text-To-Song</option>
                </select>
                <p className="text-xs text-gray-400 mt-1">
                  {modelType === 'Talking-Head-(Avatar)-Synthesis' 
                    ? 'Upload video data to train avatars that can speak and emote naturally.'
                    : 'Upload audio samples to train models that can generate songs from text.'}
                </p>
              </div>
              
              {/* Drag and Drop Area */}
              {processingState === 'idle' ? (
                <>
                  <div 
                    className={`border-2 border-dashed rounded-lg p-8 text-center ${
                      dragActive ? 'border-blue-500 bg-gray-800' : 'border-gray-600'
                    } transition-all duration-200 mb-6 ${uploadedFile ? 'bg-gray-800' : ''}`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                  >
                    {!uploadedFile ? (
                      <>
                        <CloudArrowUpIcon className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                        <p className="text-gray-300 mb-2">Drag and drop files here</p>
                        <p className="text-gray-400 text-sm mb-4">or</p>
                        <label className="btn-primary cursor-pointer">
                          Browse Files
                          <input 
                            ref={fileInputRef}
                            type="file" 
                            className="hidden" 
                            onChange={handleFileInputChange}
                            accept={modelType === 'Talking-Head-(Avatar)-Synthesis' ? 'video/*' : 'audio/*'}
                          />
                        </label>
                      </>
                    ) : (
                      <div className="flex flex-col items-center">
                        <div className="bg-blue-500 bg-opacity-10 rounded-full p-2 mb-3">
                          <CheckCircleIcon className="h-8 w-8 text-blue-500" />
                        </div>
                        <p className="text-white font-medium">{uploadedFile.name}</p>
                        <p className="text-gray-400 text-sm mt-1">
                          {(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB • {uploadedFile.type}
                        </p>
                        <button 
                          onClick={() => setUploadedFile(null)}
                          className="mt-4 text-sm text-blue-400 hover:text-blue-300"
                        >
                          Remove and upload different file
                        </button>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-gray-300 font-medium">
                      {processingState === 'uploading' && 'Uploading...'}
                      {processingState === 'analyzing' && 'Analyzing Data Quality...'}
                      {processingState === 'payment' && 'Processing Payment...'}
                      {processingState === 'complete' && 'Upload Complete!'}
                    </p>
                    <p className="text-sm text-gray-400">{processingProgress}%</p>
                  </div>
                  
                  <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${
                        processingState === 'complete' 
                          ? 'bg-green-500' 
                          : 'bg-blue-500'
                      }`} 
                      style={{ width: `${processingProgress}%` }}
                    />
                  </div>
                  
                  {processingState === 'analyzing' && (
                    <p className="mt-2 text-sm text-gray-400">
                      {processingProgress < 20 && "Analyzing video frames..."}
                      {processingProgress >= 20 && processingProgress < 40 && "Evaluating resolution quality..."}
                      {processingProgress >= 40 && processingProgress < 60 && "Assessing frame consistency..."}
                      {processingProgress >= 60 && processingProgress < 80 && "Identifying quality attributes..."}
                      {processingProgress >= 80 && "Calculating final quality score..."}
                    </p>
                  )}
                  
                  {processingState === 'payment' && (
                    <div className="mt-4 bg-gray-800 border border-gray-700 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-3">
                        <p className="text-gray-300">Data Quality Score</p>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                          qualityScore >= 90 ? 'bg-green-400/10 text-green-400' : 
                          qualityScore >= 80 ? 'bg-blue-400/10 text-blue-400' : 
                          'bg-yellow-400/10 text-yellow-400'
                        }`}>
                          {qualityScore}/100
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center mb-2">
                        <p className="text-gray-300">Payment Amount</p>
                        <p className="text-lg font-semibold text-green-500">${dataValue.toFixed(2)}</p>
                      </div>
                      
                      <p className="text-sm text-gray-400 mb-3">
                        Sending payment to: {walletAddress || '0x...'}
                      </p>
                      
                      <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                        <div className="h-full bg-green-500" style={{ width: '50%' }} />
                      </div>
                    </div>
                  )}
                  
                  {processingState === 'complete' && (
                    <div className="mt-4 p-3 border border-green-500 border-opacity-30 rounded-lg bg-green-500 bg-opacity-10">
                      <div className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                        <div>
                          <p className="text-green-400 font-medium">Upload Complete!</p>
                          <p className="text-sm text-gray-300 mt-1">
                            Your dataset has been added for processing and training has begun.
                            You can check the training progress in the Training Progress tab.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
              
              {/* Data Type Selection - automatically set based on model type */}
              <div className="mb-4">
                <label className="block text-sm text-gray-400 mb-2">Data Type</label>
                <div className="grid grid-cols-4 gap-2">
                  {['Audio', 'Text', 'Video', 'Image'].map((type) => {
                    // Set which data type is selected based on model type
                    const isRecommended = 
                      (modelType === 'Talking-Head-(Avatar)-Synthesis' && type === 'Video') ||
                      (modelType === 'Text-To-Song' && type === 'Audio');
                    
                    // Update selected data type when model changes
                    React.useEffect(() => {
                      if (modelType === 'Talking-Head-(Avatar)-Synthesis') {
                        setSelectedDataType('Video');
                      } else if (modelType === 'Text-To-Song') {
                        setSelectedDataType('Audio');
                      }
                    }, [modelType]);
                    
                    return (
                      <button
                        key={type}
                        disabled={processingState !== 'idle'}
                        className={`py-2 px-4 rounded-lg text-center ${
                          selectedDataType === type
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                        } ${isRecommended && selectedDataType !== type ? 'ring-2 ring-blue-500 ring-opacity-50' : ''}
                        ${processingState !== 'idle' ? 'opacity-50 cursor-not-allowed' : ''}`}
                        onClick={() => setSelectedDataType(type as any)}
                      >
                        {type} {isRecommended && <span className="text-xs">(Recommended)</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
              
              {/* Metadata */}
              <div className="mb-4">
                <label className="block text-sm text-gray-400 mb-2">Dataset Name</label>
                <input 
                  type="text" 
                  value={datasetName}
                  onChange={(e) => setDatasetName(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg py-2 px-3 focus:outline-none focus:border-blue-500 text-white"
                  placeholder="Enter dataset name" 
                  disabled={processingState !== 'idle'}
                />
              </div>
              
              <div className="mb-4">
                <label className="block text-sm text-gray-400 mb-2">Tags</label>
                <div className="flex items-center">
                  <TagIcon className="h-5 w-5 text-gray-400 mr-2" />
                  <input 
                    type="text" 
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg py-2 px-3 focus:outline-none focus:border-blue-500 text-white"
                    placeholder="Add tags (comma separated)" 
                    disabled={processingState !== 'idle'}
                  />
                </div>
              </div>
              
              {(selectedDataType === 'Video' || selectedDataType === 'Audio') && (
                <div className="mb-4">
                  <label className="block text-sm text-gray-400 mb-2">Wallet Address for Payment</label>
                  <div className="flex items-center">
                    <CurrencyDollarIcon className="h-5 w-5 text-gray-400 mr-2" />
                    <input 
                      type="text" 
                      value={walletAddress}
                      onChange={(e) => setWalletAddress(e.target.value)}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg py-2 px-3 focus:outline-none focus:border-blue-500 text-white"
                      placeholder="Enter wallet address (0x...)" 
                      disabled={processingState !== 'idle'}
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    {modelType === 'Talking-Head-(Avatar)-Synthesis'
                      ? 'Your payment for high-quality video data will be sent to this address'
                      : 'Your payment for high-quality audio samples will be sent to this address'}
                  </p>
                </div>
              )}
              
              <div className="mb-4">
                <label className="block text-sm text-gray-400 mb-2">License Terms</label>
                <select
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg py-2 px-3 focus:outline-none focus:border-blue-500 text-white"
                  disabled={processingState !== 'idle'}
                >
                  <option>CC-BY 4.0</option>
                  <option>CC-BY-SA 4.0</option>
                  <option>MIT</option>
                  <option>Apache 2.0</option>
                  <option>Private (Team Only)</option>
                </select>
              </div>
              
              {processingState === 'idle' ? (
                <button 
                  onClick={handleSubmit}
                  disabled={!uploadedFile || ((selectedDataType === 'Video' || selectedDataType === 'Audio') && !walletAddress)} 
                  className={`w-full px-4 py-2 rounded-lg font-medium transition-colors ${
                    uploadedFile && (!selectedDataType || (selectedDataType !== 'Video' && selectedDataType !== 'Audio') || walletAddress)
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-gray-700 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  Submit Dataset to Agent
                </button>
              ) : null}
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
