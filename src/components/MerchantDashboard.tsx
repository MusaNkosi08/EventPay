import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { TrendingUp, Users, DollarSign, Clock, Download, QrCode, Store, BarChart3, FileText, Settings, RefreshCw } from 'lucide-react';

export function MerchantDashboard() {
  const [activeView, setActiveView] = useState('');
  const [merchantData] = useState({
    businessName: 'The Festival Food Truck',
    merchantId: 'FFT-2025-001',
    location: 'Main Stage Area',
    totalSales: 18750.50,
    transactionCount: 342,
    avgTransaction: 54.83,
    pendingSettlement: 2150.75,
    settled: 16599.75,
    dailyGoal: 20000,
    peakHour: '18:00-19:00',
    topItem: 'Loaded Nachos'
  });

  const salesData = [
    { time: '12:00', sales: 450 },
    { time: '13:00', sales: 680 },
    { time: '14:00', sales: 890 },
    { time: '15:00', sales: 1250 },
    { time: '16:00', sales: 1580 },
    { time: '17:00', sales: 1920 },
    { time: '18:00', sales: 2340 },
    { time: '19:00', sales: 2180 },
    { time: '20:00', sales: 1850 },
    { time: '21:00', sales: 1520 },
    { time: '22:00', sales: 1180 }
  ];

  const menuPerformance = [
    { item: 'Loaded Nachos', sold: 89, revenue: 4005 },
    { item: 'BBQ Pulled Pork', sold: 76, revenue: 3800 },
    { item: 'Craft Beer', sold: 124, revenue: 3100 },
    { item: 'Festival Burger', sold: 52, revenue: 2340 },
    { item: 'Vegan Wrap', sold: 43, revenue: 1935 }
  ];

  const recentTransactions = [
    { id: 'GP-2025-7834', customer: 'Anonymous User', amount: 125.50, items: 'Loaded Nachos x2, Craft Beer x3', time: '19:32', status: 'completed' },
    { id: 'GP-2025-7833', customer: 'Anonymous User', amount: 89.00, items: 'BBQ Pulled Pork, Fries, Soda', time: '19:28', status: 'completed' },
    { id: 'GP-2025-7832', customer: 'Anonymous User', amount: 156.75, items: 'Festival Platter for 4', time: '19:25', status: 'completed' },
    { id: 'GP-2025-7831', customer: 'Anonymous User', amount: 67.50, items: 'Vegan Wrap x2, Juice', time: '19:22', status: 'completed' },
    { id: 'GP-2025-7830', customer: 'Anonymous User', amount: 234.00, items: 'Group Order - Mixed Items', time: '19:18', status: 'pending' }
  ];

  const renderDashboardContent = () => {
    switch (activeView) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="bg-green-500 p-1.5 rounded-lg">
                    <DollarSign className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-xs text-green-700">Today's Sales</span>
                </div>
                <p className="text-lg font-bold text-green-800">R {merchantData.totalSales.toLocaleString()}</p>
                <p className="text-xs text-green-600">{Math.round((merchantData.totalSales / merchantData.dailyGoal) * 100)}% of daily goal</p>
              </Card>

              <Card className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="bg-blue-500 p-1.5 rounded-lg">
                    <Users className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-xs text-blue-700">Transactions</span>
                </div>
                <p className="text-lg font-bold text-blue-800">{merchantData.transactionCount}</p>
                <p className="text-xs text-blue-600">Avg: R{merchantData.avgTransaction.toFixed(2)}</p>
              </Card>

              <Card className="p-4 bg-gradient-to-r from-orange-50 to-yellow-50 border-2 border-orange-200">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="bg-orange-500 p-1.5 rounded-lg">
                    <Clock className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-xs text-orange-700">Peak Hour</span>
                </div>
                <p className="text-lg font-bold text-orange-800">{merchantData.peakHour}</p>
                <p className="text-xs text-orange-600">Highest sales period</p>
              </Card>

              <Card className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="bg-purple-500 p-1.5 rounded-lg">
                    <TrendingUp className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-xs text-purple-700">Top Item</span>
                </div>
                <p className="text-lg font-bold text-purple-800">{merchantData.topItem}</p>
                <p className="text-xs text-purple-600">Best seller today</p>
              </Card>
            </div>
          </div>
        );

      case 'analytics':
        return (
          <div className="space-y-6">
            <Card className="p-6 border-2 border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-groove-purple">Sales Trend - Today</h3>
                <Button variant="outline" size="sm" className="border-groove-purple hover:bg-purple-50">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={salesData}>
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Line type="monotone" dataKey="sales" stroke="url(#gradient)" strokeWidth={3} />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#8B5CF6" />
                        <stop offset="100%" stopColor="#EC4899" />
                      </linearGradient>
                    </defs>
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="p-6 border-2 border-gray-100">
              <h3 className="text-groove-purple mb-4">Menu Performance</h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={menuPerformance}>
                    <XAxis dataKey="item" angle={-45} textAnchor="end" height={60} />
                    <YAxis />
                    <Bar dataKey="revenue" fill="url(#barGradient)" />
                    <defs>
                      <linearGradient id="barGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#8B5CF6" />
                        <stop offset="100%" stopColor="#EC4899" />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
        );

      case 'transactions':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-groove-purple">Recent Transactions</h3>
              <Button variant="outline" size="sm" onClick={() => setActiveView('')}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
            <div className="space-y-3">
              {recentTransactions.map((transaction, index) => (
                <Card key={transaction.id} className={`p-4 border-2 transition-all duration-200 hover:shadow-lg ${
                  transaction.status === 'pending' ? 'border-orange-200 hover:border-orange-300' :
                  index % 2 === 0 ? 'border-green-200 hover:border-green-300' :
                  'border-blue-200 hover:border-blue-300'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-sm font-mono text-gray-700">{transaction.id}</p>
                      <p className="text-xs text-gray-600">{transaction.items}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-green-600">R {transaction.amount.toFixed(2)}</p>
                      <p className="text-xs text-gray-500">{transaction.time}</p>
                    </div>
                  </div>
                  <Badge className={transaction.status === 'pending' ? 
                    "bg-orange-100 text-orange-800 border-orange-200 text-xs" :
                    "bg-green-100 text-green-800 border-green-200 text-xs"
                  }>
                    {transaction.status === 'pending' ? 'Pending' : 'Completed'}
                  </Badge>
                </Card>
              ))}
            </div>
          </div>
        );

      case 'settlement':
        return (
          <div className="space-y-6">
            <Card className="p-6 mb-4 border-2 border-blue-200">
              <h3 className="mb-4 text-blue-800">Settlement Status</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-blue-200">
                  <div>
                    <p className="text-sm font-medium text-blue-800">Next Settlement</p>
                    <p className="text-xs text-blue-600">Jan 31, 2025 - 09:00 AM</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-blue-800">R {merchantData.pendingSettlement.toLocaleString()}</p>
                    <Badge className="bg-orange-100 text-orange-800 border-orange-200">Pending</Badge>
                  </div>
                </div>
                
                <div className="flex justify-between items-center pb-3 border-b border-blue-200">
                  <div>
                    <p className="text-sm font-medium text-blue-800">Last Settlement</p>
                    <p className="text-xs text-blue-600">Jan 29, 2025</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-blue-800">R {merchantData.settled.toLocaleString()}</p>
                    <Badge className="bg-green-100 text-green-800 border-green-200">Completed</Badge>
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-blue-800">Total Festival Earnings</p>
                    <p className="text-xs text-blue-600">Event total to date</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-blue-800">R {(merchantData.settled + merchantData.pendingSettlement).toLocaleString()}</p>
                    <Badge className="bg-purple-100 text-purple-800 border-purple-200">Festival Total</Badge>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200">
              <h4 className="text-blue-800 text-sm mb-2">Settlement Terms</h4>
              <ul className="text-xs text-blue-700 space-y-1">
                <li>• Daily settlements at 9:00 AM</li>
                <li>• Instant settlement available for 0.5% fee</li>
                <li>• Standard processing fee: 2.5%</li>
                <li>• Real-time transaction tracking</li>
                <li>• Auto-refund of unsettled balance after event</li>
              </ul>
            </Card>
          </div>
        );

      case 'qr':
        return (
          <Card className="p-6 text-center border-2 border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50">
            <div className="bg-white p-6 rounded-2xl border-4 border-dashed border-purple-300 mb-4">
              <QrCode className="h-24 w-24 mx-auto text-purple-600" />
            </div>
            <h3 className="mb-2 text-purple-800">Payment QR Code</h3>
            <p className="text-sm text-purple-700 mb-4">
              Customers scan this code to pay with GroovePay
            </p>
            <div className="bg-white/60 p-4 rounded-lg mb-4 border border-purple-200">
              <p className="text-xs text-purple-700">Merchant ID:</p>
              <p className="font-mono text-purple-800">{merchantData.merchantId}</p>
            </div>
            <div className="bg-white/60 p-4 rounded-lg mb-4 border border-purple-200">
              <p className="text-xs text-purple-700">Location:</p>
              <p className="text-purple-800">{merchantData.location}</p>
            </div>
            <Button className="w-full bg-groove-gradient hover:opacity-90 shadow-lg mb-3">
              <Download className="h-4 w-4 mr-2" />
              Download QR Code
            </Button>
            <Button variant="outline" className="w-full border-purple-300 hover:bg-purple-50">
              <Settings className="h-4 w-4 mr-2" />
              Customize QR Code
            </Button>
          </Card>
        );

      default:
        return (
          <div className="text-center py-12">
            <Store className="h-16 w-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-gray-600 mb-2">Welcome to Your Merchant Dashboard</h3>
            <p className="text-sm text-gray-500 mb-6">
              Select an option above to view your business insights and manage your GroovePay account.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="p-6 pb-20 bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="bg-groove-gradient p-2 rounded-lg">
            <Store className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-groove-purple">Merchant Dashboard</h1>
            <p className="text-sm text-gray-600">{merchantData.businessName} • GroovePay</p>
          </div>
        </div>
        <Badge className="bg-green-100 text-green-800 border-green-200">
          <div className="h-2 w-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
          Live
        </Badge>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <Button 
          onClick={() => setActiveView('overview')}
          className={`h-16 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg ${
            activeView === 'overview' ? 'ring-2 ring-green-400' : ''
          }`}
        >
          <div className="flex flex-col items-center">
            <DollarSign className="h-6 w-6" />
            <span className="text-xs mt-1">Sales Overview</span>
          </div>
        </Button>

        <Button 
          onClick={() => setActiveView('analytics')}
          className={`h-16 bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white shadow-lg ${
            activeView === 'analytics' ? 'ring-2 ring-blue-400' : ''
          }`}
        >
          <div className="flex flex-col items-center">
            <BarChart3 className="h-6 w-6" />
            <span className="text-xs mt-1">Analytics</span>
          </div>
        </Button>

        <Button 
          onClick={() => setActiveView('transactions')}
          className={`h-16 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white shadow-lg ${
            activeView === 'transactions' ? 'ring-2 ring-purple-400' : ''
          }`}
        >
          <div className="flex flex-col items-center">
            <FileText className="h-6 w-6" />
            <span className="text-xs mt-1">Transactions</span>
          </div>
        </Button>

        <Button 
          onClick={() => setActiveView('settlement')}
          className={`h-16 bg-gradient-to-r from-orange-500 to-yellow-600 hover:from-orange-600 hover:to-yellow-700 text-white shadow-lg ${
            activeView === 'settlement' ? 'ring-2 ring-orange-400' : ''
          }`}
        >
          <div className="flex flex-col items-center">
            <Clock className="h-6 w-6" />
            <span className="text-xs mt-1">Settlement</span>
          </div>
        </Button>
      </div>

      <div className="mb-6">
        <Button 
          onClick={() => setActiveView('qr')}
          className={`w-full h-16 bg-groove-gradient hover:opacity-90 text-white shadow-lg ${
            activeView === 'qr' ? 'ring-2 ring-purple-400' : ''
          }`}
        >
          <div className="flex items-center justify-center space-x-3">
            <QrCode className="h-6 w-6" />
            <span>Payment QR Code</span>
          </div>
        </Button>
      </div>

      {/* Dynamic Content */}
      <div className="min-h-[300px]">
        {renderDashboardContent()}
      </div>
    </div>
  );
}