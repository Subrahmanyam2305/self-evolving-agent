import React, { useState } from 'react';
import { CheckCircleIcon, ExclamationCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';

type QualityCriterion = {
  id: string;
  name: string;
  description: string;
  status: 'passed' | 'warning' | 'failed' | 'checking';
};

type QualityCheckerProps = {
  fileType: 'audio' | 'text' | 'video' | 'image';
  onQualityCheck: (overallScore: number, criteria: QualityCriterion[]) => void;
  file?: File;
  textContent?: string;
};

const QualityChecker: React.FC<QualityCheckerProps> = ({ fileType, onQualityCheck, file, textContent }) => {
  const [isChecking, setIsChecking] = useState(false);
  const [criteria, setCriteria] = useState<QualityCriterion[]>([]);
  const [overallScore, setOverallScore] = useState<number | null>(null);
  
  // These criteria would change based on the fileType
  const getInitialCriteria = () => {
    switch (fileType) {
      case 'audio':
        return [
          { id: 'length', name: 'Length Check', description: 'Audio should be 5-30 seconds', status: 'checking' },
          { id: 'noise', name: 'Background Noise', description: 'Minimal background noise', status: 'checking' },
          { id: 'clarity', name: 'Clarity', description: 'Voice/sound is clear and understandable', status: 'checking' },
          { id: 'format', name: 'Format Check', description: 'Supported format (MP3, WAV, OGG)', status: 'checking' },
        ];
      case 'text':
        return [
          { id: 'length', name: 'Length Check', description: 'Text should be 10-500 characters', status: 'checking' },
          { id: 'language', name: 'Language Detection', description: 'Matches required language', status: 'checking' },
          { id: 'content', name: 'Content Check', description: 'Relevant to requested topic', status: 'checking' },
          { id: 'format', name: 'Format Check', description: 'Follows formatting requirements', status: 'checking' },
        ];
      case 'video':
        return [
          { id: 'length', name: 'Length Check', description: 'Video should be 5-60 seconds', status: 'checking' },
          { id: 'resolution', name: 'Resolution Check', description: 'At least 720p resolution', status: 'checking' },
          { id: 'stability', name: 'Stability', description: 'Minimal camera shake', status: 'checking' },
          { id: 'format', name: 'Format Check', description: 'Supported format (MP4, MOV, WebM)', status: 'checking' },
        ];
      case 'image':
        return [
          { id: 'resolution', name: 'Resolution Check', description: 'At least 1280x720 pixels', status: 'checking' },
          { id: 'clarity', name: 'Clarity', description: 'Image is clear and focused', status: 'checking' },
          { id: 'lighting', name: 'Lighting', description: 'Adequate lighting conditions', status: 'checking' },
          { id: 'format', name: 'Format Check', description: 'Supported format (JPG, PNG, WebP)', status: 'checking' },
        ];
      default:
        return [];
    }
  };

  const checkQuality = () => {
    setIsChecking(true);
    const initialCriteria = getInitialCriteria();
    setCriteria(initialCriteria);
    
    // Simulate quality checking with a timeout
    // In a real application, this would use actual analysis logic
    setTimeout(() => {
      // Simulate random results for demonstration
      const updatedCriteria = initialCriteria.map(criterion => {
        const randomValue = Math.random();
        let status: QualityCriterion['status'];
        
        if (randomValue > 0.7) status = 'passed';
        else if (randomValue > 0.4) status = 'warning';
        else status = 'failed';
        
        return { ...criterion, status };
      });
      
      setCriteria(updatedCriteria);
      
      // Calculate overall score based on criteria results
      const passedCount = updatedCriteria.filter(c => c.status === 'passed').length;
      const warningCount = updatedCriteria.filter(c => c.status === 'warning').length;
      const score = Math.round((passedCount * 100 + warningCount * 50) / updatedCriteria.length);
      
      setOverallScore(score);
      setIsChecking(false);
      onQualityCheck(score, updatedCriteria);
    }, 2000);
  };

  const getStatusIcon = (status: QualityCriterion['status']) => {
    switch (status) {
      case 'passed':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case 'warning':
        return <ExclamationCircleIcon className="h-5 w-5 text-yellow-500" />;
      case 'failed':
        return <XCircleIcon className="h-5 w-5 text-red-500" />;
      case 'checking':
        return (
          <div className="h-5 w-5 rounded-full border-2 border-gray-300 border-t-neon-blue animate-spin"></div>
        );
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 50) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <div className="panel neon-border border-neon-purple">
      <h3 className="text-lg font-semibold mb-4">Submission Quality Checker</h3>
      
      {criteria.length === 0 ? (
        <div className="text-center py-4">
          <p className="text-gray-300 mb-4">Check the quality of your submission before uploading</p>
          <button 
            className="btn-primary"
            onClick={checkQuality}
            disabled={!file && !textContent}
          >
            Start Quality Check
          </button>
          {!file && !textContent && (
            <p className="text-sm text-gray-400 mt-2">Upload a file or enter text first</p>
          )}
        </div>
      ) : (
        <div>
          <div className="space-y-3 mb-4">
            {criteria.map((criterion) => (
              <div key={criterion.id} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{criterion.name}</p>
                  <p className="text-xs text-gray-400">{criterion.description}</p>
                </div>
                {getStatusIcon(criterion.status)}
              </div>
            ))}
          </div>
          
          {overallScore !== null && (
            <div className="text-center pt-4 border-t border-gray-700">
              <p className="text-sm text-gray-400 mb-2">Overall Quality Score</p>
              <p className={`text-3xl font-bold ${getScoreColor(overallScore)}`}>
                {overallScore}/100
              </p>
              <p className="text-sm text-gray-400 mt-2">
                {overallScore >= 80 ? 'Excellent quality!' : 
                 overallScore >= 50 ? 'Acceptable quality with some issues' :
                 'Quality issues detected - please improve your submission'}
              </p>
            </div>
          )}
          
          {isChecking && (
            <div className="text-center py-4">
              <p className="text-sm text-gray-400">Analyzing submission quality...</p>
            </div>
          )}
          
          {!isChecking && overallScore !== null && (
            <div className="flex justify-center mt-4">
              <button 
                className="btn-secondary mr-3"
                onClick={() => {
                  setCriteria([]);
                  setOverallScore(null);
                }}
              >
                Reset
              </button>
              <button 
                className="btn-primary"
                disabled={overallScore < 50}
              >
                {overallScore >= 50 ? 'Submit' : 'Improve Quality First'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default QualityChecker;
