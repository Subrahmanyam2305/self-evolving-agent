import React, { useState } from 'react';
import Head from 'next/head';
import MainLayout from '@/components/layout/MainLayout';
import { Switch } from '@headlessui/react';

const SettingsPage = () => {
  // Agent Settings State
  const [autoRequests, setAutoRequests] = useState(true);
  const [maxRewardBudget, setMaxRewardBudget] = useState(500);
  const [riskTolerance, setRiskTolerance] = useState(50);
  
  // User Settings State
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [skillCategories, setSkillCategories] = useState({
    singing: true,
    coding: true,
    writing: false,
    emotionalSpeech: true,
    weatherReporting: false
  });
  const [privacySettings, setPrivacySettings] = useState({
    shareSubmissions: true,
    allowProfileSharing: false,
    anonymizeContributions: false
  });

  const handleRiskToleranceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRiskTolerance(Number(e.target.value));
  };
  
  const handleMaxRewardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMaxRewardBudget(Number(e.target.value));
  };

  return (
    <MainLayout>
      <Head>
        <title>Settings - TRULY-Self-Evolving-Agent</title>
      </Head>
      
      <div className="ml-20 md:ml-64">
        <h1 className="text-2xl font-bold mb-6">Settings</h1>
        
        {/* Agent Settings */}
        <div className="panel neon-border border-neon-blue mb-8">
          <h2 className="text-xl font-semibold mb-6">Agent Settings</h2>
          
          <div className="space-y-6">
            {/* Allow Auto Requests */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Allow Auto Requests</p>
                <p className="text-sm text-gray-400">Allow agent to automatically create data requests</p>
              </div>
              <Switch
                checked={autoRequests}
                onChange={setAutoRequests}
                className={`${
                  autoRequests ? 'bg-gradient-to-r from-neon-blue to-neon-purple' : 'bg-dark-card'
                } relative inline-flex h-6 w-12 items-center rounded-full transition-colors focus:outline-none`}
              >
                <span
                  className={`${
                    autoRequests ? 'translate-x-6' : 'translate-x-1'
                  } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
                />
              </Switch>
            </div>
            
            {/* Max Reward Budget */}
            <div>
              <div className="flex justify-between mb-2">
                <p className="font-medium">Max Reward Budget</p>
                <p className="text-sm font-semibold">${maxRewardBudget}</p>
              </div>
              <input
                type="range"
                min="0"
                max="1000"
                step="10"
                value={maxRewardBudget}
                onChange={handleMaxRewardChange}
                className="w-full h-2 bg-dark-card rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between mt-1 text-xs text-gray-400">
                <span>$0</span>
                <span>$1000</span>
              </div>
            </div>
            
            {/* Risk Tolerance */}
            <div>
              <div className="flex justify-between mb-2">
                <p className="font-medium">Risk Tolerance</p>
                <p className="text-sm">
                  {riskTolerance < 33 ? 'Conservative' : riskTolerance < 66 ? 'Balanced' : 'Aggressive'}
                </p>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={riskTolerance}
                onChange={handleRiskToleranceChange}
                className="w-full h-2 bg-dark-card rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between mt-1 text-xs text-gray-400">
                <span>Conservative</span>
                <span>Aggressive</span>
              </div>
              <p className="text-xs text-gray-400 mt-2">
                Higher risk tolerance allows the agent to experiment with more unconventional data and learning approaches
              </p>
            </div>
          </div>
        </div>
        
        {/* User Settings */}
        <div className="panel neon-border border-neon-purple mb-8">
          <h2 className="text-xl font-semibold mb-6">User Settings</h2>
          
          {/* Profile */}
          <div className="mb-8">
            <h3 className="text-lg font-medium mb-4">Profile</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Display Name</label>
                <input
                  type="text"
                  className="w-full bg-dark-card border border-gray-700 rounded-lg py-2 px-3 focus:outline-none focus:border-neon-blue text-white"
                  defaultValue="User123"
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-400 mb-1">Email</label>
                <input
                  type="email"
                  className="w-full bg-dark-card border border-gray-700 rounded-lg py-2 px-3 focus:outline-none focus:border-neon-blue text-white"
                  defaultValue="user@example.com"
                />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm text-gray-400 mb-1">Bio</label>
                <textarea
                  className="w-full bg-dark-card border border-gray-700 rounded-lg py-2 px-3 focus:outline-none focus:border-neon-blue text-white"
                  rows={3}
                  defaultValue="Data contributor focused on audio samples and emotional speech patterns."
                />
              </div>
            </div>
          </div>
          
          {/* Notifications */}
          <div className="mb-8">
            <h3 className="text-lg font-medium mb-4">Notifications</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm">Email Notifications</p>
                <Switch
                  checked={emailNotifications}
                  onChange={setEmailNotifications}
                  className={`${
                    emailNotifications ? 'bg-gradient-to-r from-neon-blue to-neon-purple' : 'bg-dark-card'
                  } relative inline-flex h-6 w-12 items-center rounded-full transition-colors focus:outline-none`}
                >
                  <span
                    className={`${
                      emailNotifications ? 'translate-x-6' : 'translate-x-1'
                    } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
                  />
                </Switch>
              </div>
              
              <div className="flex items-center justify-between">
                <p className="text-sm">Push Notifications</p>
                <Switch
                  checked={pushNotifications}
                  onChange={setPushNotifications}
                  className={`${
                    pushNotifications ? 'bg-gradient-to-r from-neon-blue to-neon-purple' : 'bg-dark-card'
                  } relative inline-flex h-6 w-12 items-center rounded-full transition-colors focus:outline-none`}
                >
                  <span
                    className={`${
                      pushNotifications ? 'translate-x-6' : 'translate-x-1'
                    } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
                  />
                </Switch>
              </div>
            </div>
          </div>
          
          {/* Preferred Skill Categories */}
          <div className="mb-8">
            <h3 className="text-lg font-medium mb-4">Preferred Skill Categories</h3>
            <p className="text-sm text-gray-400 mb-4">Select categories you're most interested in contributing to</p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {Object.entries(skillCategories).map(([key, value]) => (
                <div key={key} className="flex items-center">
                  <input
                    type="checkbox"
                    id={key}
                    checked={value}
                    onChange={() => setSkillCategories(prev => ({...prev, [key]: !prev[key]}))}
                    className="h-4 w-4 rounded border-gray-700 text-neon-blue focus:ring-neon-blue bg-dark-card"
                  />
                  <label htmlFor={key} className="ml-2 text-sm">
                    {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
                  </label>
                </div>
              ))}
            </div>
          </div>
          
          {/* Privacy Controls */}
          <div>
            <h3 className="text-lg font-medium mb-4">Privacy Controls</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Share Submissions Publicly</p>
                  <p className="text-xs text-gray-400">Allow your submissions to be viewed by other users</p>
                </div>
                <Switch
                  checked={privacySettings.shareSubmissions}
                  onChange={() => setPrivacySettings(prev => ({...prev, shareSubmissions: !prev.shareSubmissions}))}
                  className={`${
                    privacySettings.shareSubmissions ? 'bg-gradient-to-r from-neon-blue to-neon-purple' : 'bg-dark-card'
                  } relative inline-flex h-6 w-12 items-center rounded-full transition-colors focus:outline-none`}
                >
                  <span
                    className={`${
                      privacySettings.shareSubmissions ? 'translate-x-6' : 'translate-x-1'
                    } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
                  />
                </Switch>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Allow Profile Sharing</p>
                  <p className="text-xs text-gray-400">Make your profile visible to other contributors</p>
                </div>
                <Switch
                  checked={privacySettings.allowProfileSharing}
                  onChange={() => setPrivacySettings(prev => ({...prev, allowProfileSharing: !prev.allowProfileSharing}))}
                  className={`${
                    privacySettings.allowProfileSharing ? 'bg-gradient-to-r from-neon-blue to-neon-purple' : 'bg-dark-card'
                  } relative inline-flex h-6 w-12 items-center rounded-full transition-colors focus:outline-none`}
                >
                  <span
                    className={`${
                      privacySettings.allowProfileSharing ? 'translate-x-6' : 'translate-x-1'
                    } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
                  />
                </Switch>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Anonymize Contributions</p>
                  <p className="text-xs text-gray-400">Hide your identity from submissions</p>
                </div>
                <Switch
                  checked={privacySettings.anonymizeContributions}
                  onChange={() => setPrivacySettings(prev => ({...prev, anonymizeContributions: !prev.anonymizeContributions}))}
                  className={`${
                    privacySettings.anonymizeContributions ? 'bg-gradient-to-r from-neon-blue to-neon-purple' : 'bg-dark-card'
                  } relative inline-flex h-6 w-12 items-center rounded-full transition-colors focus:outline-none`}
                >
                  <span
                    className={`${
                      privacySettings.anonymizeContributions ? 'translate-x-6' : 'translate-x-1'
                    } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
                  />
                </Switch>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex justify-end mb-8">
          <button className="btn-primary px-8">Save Settings</button>
        </div>
      </div>
    </MainLayout>
  );
};

export default SettingsPage;
