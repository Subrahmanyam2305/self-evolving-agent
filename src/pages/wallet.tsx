import React from 'react';
import Head from 'next/head';
import MainLayout from '@/components/layout/MainLayout';
import { CurrencyDollarIcon, ArrowUpRightIcon, ArrowDownRightIcon, ClockIcon } from '@heroicons/react/24/outline';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

type Transaction = {
  id: string;
  date: string;
  amount: string;
  type: 'earning' | 'payout';
  status: 'completed' | 'pending' | 'failed';
  task: string;
};

const Wallet = () => {
  // Sample earnings data
  const earningsData = [
    { month: 'Jun', earnings: 150 },
    { month: 'Jul', earnings: 230 },
    { month: 'Aug', earnings: 180 },
    { month: 'Sep', earnings: 320 },
    { month: 'Oct', earnings: 270 },
    { month: 'Nov', earnings: 450 },
  ];

  // Sample transactions
  const transactions: Transaction[] = [
    {
      id: 'TX-001',
      date: '2023-11-15',
      amount: '+$45.00',
      type: 'earning',
      status: 'completed',
      task: 'Tamil Singing Examples'
    },
    {
      id: 'TX-002',
      date: '2023-11-10',
      amount: '-$120.00',
      type: 'payout',
      status: 'completed',
      task: 'Withdrawal to PayPal'
    },
    {
      id: 'TX-003',
      date: '2023-11-05',
      amount: '+$30.00',
      type: 'earning',
      status: 'completed',
      task: 'Emotional Text Samples'
    },
    {
      id: 'TX-004',
      date: '2023-10-28',
      amount: '+$24.00',
      type: 'earning',
      status: 'pending',
      task: 'Weather Reports'
    },
    {
      id: 'TX-005',
      date: '2023-10-15',
      amount: '-$75.00',
      type: 'payout',
      status: 'completed',
      task: 'Crypto Withdrawal'
    }
  ];

  const getStatusColor = (status: Transaction['status']) => {
    switch (status) {
      case 'completed': return 'bg-green-500 bg-opacity-20 text-green-500';
      case 'pending': return 'bg-yellow-500 bg-opacity-20 text-yellow-500';
      case 'failed': return 'bg-red-500 bg-opacity-20 text-red-500';
    }
  };

  return (
    <MainLayout>
      <Head>
        <title>Wallet & Rewards - TRULY-Self-Evolving-Agent</title>
      </Head>
      
      <div className="ml-20 md:ml-64">
        <h1 className="text-2xl font-bold mb-6">Wallet & Rewards</h1>
        
        {/* Balance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="panel neon-border border-neon-blue">
            <p className="text-sm text-gray-400 mb-1">Available Balance</p>
            <div className="flex items-baseline">
              <CurrencyDollarIcon className="h-5 w-5 text-green-500 mr-2" />
              <span className="text-3xl font-bold text-white">$285.00</span>
            </div>
            <div className="flex justify-end mt-4">
              <button className="btn-primary">Withdraw</button>
            </div>
          </div>
          
          <div className="panel neon-border border-neon-purple">
            <p className="text-sm text-gray-400 mb-1">Pending Rewards</p>
            <div className="flex items-baseline">
              <ClockIcon className="h-5 w-5 text-yellow-500 mr-2" />
              <span className="text-3xl font-bold text-white">$24.00</span>
            </div>
            <p className="text-xs text-gray-400 mt-4">Rewards pending approval and verification</p>
          </div>
          
          <div className="panel neon-border border-neon-cyan">
            <p className="text-sm text-gray-400 mb-1">Total Earned</p>
            <div className="flex items-baseline">
              <CurrencyDollarIcon className="h-5 w-5 text-blue-500 mr-2" />
              <span className="text-3xl font-bold text-white">$504.00</span>
            </div>
            <div className="flex items-center mt-4 text-green-500 text-sm">
              <ArrowUpRightIcon className="h-4 w-4 mr-1" />
              <span>+45% this month</span>
            </div>
          </div>
        </div>
        
        {/* Reward Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="panel neon-border border-neon-blue">
            <h2 className="text-xl font-semibold mb-4">Earnings Over Time</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={earningsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="month" stroke="#999" />
                  <YAxis stroke="#999" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1E1E1E', borderColor: '#333', borderRadius: '0.5rem' }} 
                    labelStyle={{ color: '#fff' }}
                    formatter={(value) => [`$${value}`, 'Earnings']}
                  />
                  <Line type="monotone" dataKey="earnings" stroke="#4FACFE" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="panel neon-border border-neon-purple">
            <h2 className="text-xl font-semibold mb-4">Task-wise Earnings</h2>
            <div className="space-y-4">
              <div className="panel bg-dark">
                <div className="flex justify-between mb-1">
                  <p className="text-sm font-medium">Tamil Singing</p>
                  <p className="text-sm font-medium text-green-500">$120.00</p>
                </div>
                <div className="w-full h-2 bg-dark-card rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-neon-blue to-neon-purple" style={{ width: '24%' }}></div>
                </div>
                <p className="text-xs text-gray-400 mt-1">24% of total earnings</p>
              </div>
              
              <div className="panel bg-dark">
                <div className="flex justify-between mb-1">
                  <p className="text-sm font-medium">Emotional Text</p>
                  <p className="text-sm font-medium text-green-500">$89.00</p>
                </div>
                <div className="w-full h-2 bg-dark-card rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-neon-blue to-neon-purple" style={{ width: '18%' }}></div>
                </div>
                <p className="text-xs text-gray-400 mt-1">18% of total earnings</p>
              </div>
              
              <div className="panel bg-dark">
                <div className="flex justify-between mb-1">
                  <p className="text-sm font-medium">Weather Reports</p>
                  <p className="text-sm font-medium text-green-500">$75.00</p>
                </div>
                <div className="w-full h-2 bg-dark-card rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-neon-blue to-neon-purple" style={{ width: '15%' }}></div>
                </div>
                <p className="text-xs text-gray-400 mt-1">15% of total earnings</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Payout Methods */}
        <div className="panel neon-border border-neon-blue mb-8">
          <h2 className="text-xl font-semibold mb-4">Payout Methods</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="panel bg-dark">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 to-yellow-500 flex items-center justify-center text-white font-bold">₿</div>
                <p className="ml-3 font-medium">Crypto Wallet</p>
              </div>
              <input 
                type="text" 
                className="w-full bg-dark-card border border-gray-700 rounded-lg py-2 px-3 focus:outline-none focus:border-neon-blue text-white text-sm mb-4"
                placeholder="0x..." 
              />
              <button className="btn-secondary w-full text-sm">Connect Wallet</button>
            </div>
            
            <div className="panel bg-dark">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold">P</div>
                <p className="ml-3 font-medium">PayPal</p>
              </div>
              <input 
                type="email" 
                className="w-full bg-dark-card border border-gray-700 rounded-lg py-2 px-3 focus:outline-none focus:border-neon-blue text-white text-sm mb-4"
                placeholder="email@example.com" 
              />
              <button className="btn-secondary w-full text-sm">Connect PayPal</button>
            </div>
            
            <div className="panel bg-dark">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple flex items-center justify-center text-white font-bold">A</div>
                <p className="ml-3 font-medium">In-App Credit</p>
              </div>
              <div className="flex justify-between mb-4">
                <p className="text-sm text-gray-400">Current Balance:</p>
                <p className="text-sm font-medium">285 Credits</p>
              </div>
              <button className="btn-secondary w-full text-sm">Convert to Credits</button>
            </div>
          </div>
        </div>
        
        {/* Transaction History */}
        <h2 className="text-xl font-semibold mb-4">Transaction History</h2>
        <div className="panel neon-border border-neon-purple overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left">
                <th className="px-4 py-3 border-b border-gray-700">Transaction ID</th>
                <th className="px-4 py-3 border-b border-gray-700">Date</th>
                <th className="px-4 py-3 border-b border-gray-700">Amount</th>
                <th className="px-4 py-3 border-b border-gray-700">Type</th>
                <th className="px-4 py-3 border-b border-gray-700">Status</th>
                <th className="px-4 py-3 border-b border-gray-700">Details</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-dark-card">
                  <td className="px-4 py-3 border-b border-gray-700">{tx.id}</td>
                  <td className="px-4 py-3 border-b border-gray-700">{tx.date}</td>
                  <td className="px-4 py-3 border-b border-gray-700">
                    <span className={tx.type === 'earning' ? 'text-green-500' : 'text-red-500'}>
                      {tx.amount}
                    </span>
                  </td>
                  <td className="px-4 py-3 border-b border-gray-700">
                    <div className="flex items-center">
                      {tx.type === 'earning' ? (
                        <ArrowUpRightIcon className="h-4 w-4 text-green-500 mr-1" />
                      ) : (
                        <ArrowDownRightIcon className="h-4 w-4 text-red-500 mr-1" />
                      )}
                      {tx.type === 'earning' ? 'Earning' : 'Payout'}
                    </div>
                  </td>
                  <td className="px-4 py-3 border-b border-gray-700">
                    <span className={`badge ${getStatusColor(tx.status)}`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 border-b border-gray-700">{tx.task}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </MainLayout>
  );
};

export default Wallet;
