import React, { useState } from 'react';
import { 
  MicrophoneIcon, 
  DocumentTextIcon, 
  VideoCameraIcon, 
  PhotoIcon,
  ArrowUpTrayIcon
} from '@heroicons/react/24/outline';
import QualityChecker from './QualityChecker';

type TaskSubmissionFormProps = {
  taskId: number;
  taskTitle: string;
  taskType: 'audio' | 'text' | 'video' | 'image';
  onClose: () => void;
};

type QualityCriterion = {
  id: string;
  name: string;
  description: string;
  status: 'passed' | 'warning' | 'failed' | 'checking';
};

const TaskSubmissionForm: React.FC<TaskSubmissionFormProps> = ({ 
  taskId, 
  taskTitle, 
  taskType, 
  onClose 
}) => {
  const [file, setFile] = useState<File | null>(null);
  const [textContent, setTextContent] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [qualityScore, setQualityScore] = useState<number | null>(null);
  const [qualityCriteria, setQualityCriteria] = useState<QualityCriterion[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleQualityCheck = (score: number, criteria: QualityCriterion[]) => {
    setQualityScore(score);
    setQualityCriteria(criteria);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate submission with timeout
    setTimeout(() => {
      setIsSubmitting(false);
      onClose();
      // In a real app, you would submit to your API here
      alert('Task submitted successfully!');
    }, 1500);
  };

  const startRecording = () => {
    setIsRecording(true);
    // In a real app, you would handle actual recording here
    
    // Simulate recording for 3 seconds
    setTimeout(() => {
      setIsRecording(false);
      setFile(new File(["dummy content"], "recording.mp3", { type: "audio/mpeg" }));
    }, 3000);
  };

  const getTypeIcon = () => {
    switch (taskType) {
      case 'audio':
        return <MicrophoneIcon className="h-6 w-6 text-neon-blue" />;
      case 'text':
        return <DocumentTextIcon className="h-6 w-6 text-neon-blue" />;
      case 'video':
        return <VideoCameraIcon className="h-6 w-6 text-neon-blue" />;
      case 'image':
        return <PhotoIcon className="h-6 w-6 text-neon-blue" />;
    }
  };

  return (
    <div className="panel neon-border border-neon-purple">
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center">
          {getTypeIcon()}
          <h3 className="text-xl font-semibold ml-2">Task Submission</h3>
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      <div className="mb-6">
        <p className="text-sm text-gray-400">Task ID: #{taskId}</p>
        <h4 className="text-lg font-medium">{taskTitle}</h4>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Audio/Video Input */}
        {(taskType === 'audio' || taskType === 'video') && (
          <div>
            <label className="block text-sm text-gray-400 mb-2">Upload or Record {taskType === 'audio' ? 'Audio' : 'Video'}</label>
            <div className="grid grid-cols-2 gap-4">
              <div className="panel bg-dark">
                <input
                  type="file"
                  id="file-upload"
                  accept={taskType === 'audio' ? 'audio/*' : 'video/*'}
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label
                  htmlFor="file-upload"
                  className="flex flex-col items-center justify-center h-32 cursor-pointer border-2 border-dashed border-gray-600 rounded-lg hover:border-neon-blue transition-colors"
                >
                  <ArrowUpTrayIcon className="h-8 w-8 text-gray-400 mb-2" />
                  <span className="text-sm text-gray-300">Click to upload</span>
                  <span className="text-xs text-gray-400 mt-1">
                    {taskType === 'audio' ? 'MP3, WAV, OGG' : 'MP4, MOV, WebM'}
                  </span>
                </label>
              </div>
              
              <div className="panel bg-dark">
                <button
                  type="button"
                  onClick={startRecording}
                  disabled={isRecording}
                  className={`flex flex-col items-center justify-center h-32 w-full rounded-lg border-2 ${
                    isRecording ? 'border-red-500 animate-pulse' : 'border-gray-600'
                  } hover:border-neon-blue transition-colors`}
                >
                  {isRecording ? (
                    <>
                      <span className="h-8 w-8 rounded-full bg-red-500 animate-pulse mb-2"></span>
                      <span className="text-sm text-gray-300">Recording...</span>
                      <span className="text-xs text-gray-400 mt-1">Click to stop</span>
                    </>
                  ) : (
                    <>
                      {taskType === 'audio' ? (
                        <MicrophoneIcon className="h-8 w-8 text-gray-400 mb-2" />
                      ) : (
                        <VideoCameraIcon className="h-8 w-8 text-gray-400 mb-2" />
                      )}
                      <span className="text-sm text-gray-300">Record {taskType === 'audio' ? 'audio' : 'video'}</span>
                      <span className="text-xs text-gray-400 mt-1">Click to start</span>
                    </>
                  )}
                </button>
              </div>
            </div>
            
            {file && (
              <div className="mt-3 panel bg-dark flex items-center justify-between">
                <div className="flex items-center">
                  {taskType === 'audio' ? (
                    <MicrophoneIcon className="h-5 w-5 text-gray-400 mr-2" />
                  ) : (
                    <VideoCameraIcon className="h-5 w-5 text-gray-400 mr-2" />
                  )}
                  <span className="text-sm">{file.name}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setFile(null)}
                  className="text-gray-400 hover:text-white"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        )}
        
        {/* Text Input */}
        {taskType === 'text' && (
          <div>
            <label className="block text-sm text-gray-400 mb-2">Enter Text Content</label>
            <textarea
              value={textContent}
              onChange={(e) => setTextContent(e.target.value)}
              className="w-full bg-dark-card border border-gray-700 rounded-lg py-3 px-4 focus:outline-none focus:border-neon-blue text-white"
              rows={6}
              placeholder="Type your text submission here..."
            />
          </div>
        )}
        
        {/* Image Input */}
        {taskType === 'image' && (
          <div>
            <label className="block text-sm text-gray-400 mb-2">Upload Image</label>
            <input
              type="file"
              id="image-upload"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <label
              htmlFor="image-upload"
              className="flex flex-col items-center justify-center h-40 cursor-pointer border-2 border-dashed border-gray-600 rounded-lg hover:border-neon-blue transition-colors"
            >
              {file ? (
                <div className="relative w-full h-full p-2">
                  <img
                    src={URL.createObjectURL(file)}
                    alt="Preview"
                    className="w-full h-full object-contain rounded"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setFile(null);
                    }}
                    className="absolute top-1 right-1 bg-dark-card rounded-full p-1"
                  >
                    <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ) : (
                <>
                  <PhotoIcon className="h-10 w-10 text-gray-400 mb-2" />
                  <span className="text-sm text-gray-300">Click to upload an image</span>
                  <span className="text-xs text-gray-400 mt-1">JPG, PNG, WebP</span>
                </>
              )}
            </label>
          </div>
        )}
        
        {/* Quality Checker */}
        <QualityChecker
          fileType={taskType}
          onQualityCheck={handleQualityCheck}
          file={file ?? undefined}
          textContent={taskType === 'text' ? textContent : undefined}
        />
        
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting || qualityScore === null || qualityScore < 50}
            className="btn-primary"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Task'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TaskSubmissionForm;
