import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { 
  Wallet as WalletIcon, 
  TrendingUp, 
  TrendingDown, 
  Plus,
  Minus,
  ChevronDown
} from 'lucide-react';

const Wallet = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [selectedWallet, setSelectedWallet] = useState('MetaMask');
  const [depositAmount, setDepositAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [userBalance, setUserBalance] = useState({
    total: 100500.75,
    matic: 125.50,
    inr: 10250.75
  });

  // Wallet providers
  const walletProviders = [
    { name: 'MetaMask', icon: '🦊', description: 'Connect using MetaMask' },
    { name: 'Coinbase Wallet', icon: '🔵', description: 'Connect using Coinbase' },
    { name: 'WalletConnect', icon: '🔗', description: 'Scan with WalletConnect' },
    { name: 'Trust Wallet', icon: '🛡️', description: 'Connect using Trust Wallet' },
    { name: 'Phantom', icon: '👻', description: 'Connect using Phantom' },
  ];

  // Mock data based on the image
  const totalBalance = 100500.75;
  const maticBalance = 125.50;
  
  const assets = [
    {
      name: 'Polygon',
      symbol: 'MATIC',
      amount: 125.50,
      value: 250250.50,
      icon: '🟣'
    },
    {
      name: 'Indian Rupee',
      symbol: 'INR',
      amount: 10250.75,
      value: 10250.75,
      icon: '₹'
    }
  ];

  const transactions = [
    {
      id: '8x123...a4f6',
      type: 'payment',
      description: 'Hotel Booking',
      amount: -25.5,
      currency: 'MATIC',
      status: 'completed',
      timestamp: new Date().toISOString()
    },
    {
      id: '8x456...b5d1',
      type: 'deposit',
      description: 'From Exchange',
      amount: +151,
      currency: 'MATIC',
      status: 'completed',
      timestamp: new Date().toISOString()
    }
  ];

  const handleConnectWallet = (walletName: string) => {
    setSelectedWallet(walletName);
    // Simulate wallet connection
    setTimeout(() => {
      setIsConnected(true);
      setWalletAddress('0x742d...CBD7');
    }, 1000);
  };

  const handleDeposit = () => {
    if (depositAmount && parseFloat(depositAmount) > 0) {
      const amount = parseFloat(depositAmount);
      setUserBalance(prev => ({
        ...prev,
        total: prev.total + amount,
        matic: prev.matic + (amount * 0.1), // Simulate conversion rate
        inr: prev.inr + (amount * 0.9)
      }));
      setDepositAmount('');
    }
  };

  const handleWithdraw = () => {
    if (withdrawAmount && parseFloat(withdrawAmount) > 0) {
      const amount = parseFloat(withdrawAmount);
      if (amount <= userBalance.total) {
        setUserBalance(prev => ({
          ...prev,
          total: prev.total - amount,
          matic: Math.max(0, prev.matic - (amount * 0.1)),
          inr: Math.max(0, prev.inr - (amount * 0.9))
        }));
        setWithdrawAmount('');
      }
    }
  };  const handleWalletConnect = () => {
    handleConnectWallet('MetaMask');
  };

  const handleDisconnectWallet = () => {
    setIsConnected(false);
    setWalletAddress('');
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Wallet Overview</h1>
              {isConnected ? (
                <p className="text-gray-600 mt-1">
                  Connected to: {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
                </p>
              ) : (
                <p className="text-gray-600 mt-1">
                  Connect your wallet to access payments and bookings
                </p>
              )}
            </div>
            <div className="flex items-center gap-3">
              {isConnected && (
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  🟢 Polygon Network
                </Badge>
              )}
              {isConnected ? (
                <Button 
                  onClick={handleDisconnectWallet}
                  variant="outline"
                  size="sm"
                  className="text-gray-900 border-gray-300 hover:bg-gray-50"
                >
                  Disconnect
                </Button>
              ) : (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      className="bg-green-600 hover:bg-green-700 text-white"
                      size="sm"
                    >
                      Connect Wallet
                      <ChevronDown className="w-4 h-4 ml-2" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-64">
                    {walletProviders.map((provider, index) => (
                      <DropdownMenuItem 
                        key={index}
                        onClick={() => handleConnectWallet(provider.name)}
                        className="flex items-center gap-3 p-3 cursor-pointer"
                      >
                        <span className="text-lg">{provider.icon}</span>
                        <div>
                          <div className="font-semibold">{provider.name}</div>
                          <div className="text-xs text-gray-500">{provider.description}</div>
                        </div>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
          </div>

          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-6 bg-gray-100 border-gray-200">
              <TabsTrigger value="overview" className="text-gray-700 data-[state=active]:bg-green-600 data-[state=active]:text-white">Overview</TabsTrigger>
              <TabsTrigger value="deposit" className="text-gray-700 data-[state=active]:bg-green-600 data-[state=active]:text-white">Deposit</TabsTrigger>
              <TabsTrigger value="withdraw" className="text-gray-700 data-[state=active]:bg-green-600 data-[state=active]:text-white">Withdraw</TabsTrigger>
              <TabsTrigger value="summary" className="text-gray-700 data-[state=active]:bg-green-600 data-[state=active]:text-white">Summary</TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              {!isConnected ? (
                <div className="space-y-8">
                  {/* Welcome Section */}
                  <div className="text-center py-8">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-400 to-blue-500 rounded-full mb-4">
                      <WalletIcon className="w-10 h-10 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome to JharkhandSetu Wallet</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                      Secure, fast, and easy payments for your travel bookings. Connect your wallet to get started with seamless transactions.
                    </p>
                  </div>

                  {/* Features Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="border border-gray-200 hover:shadow-lg transition-shadow duration-200">
                      <CardHeader className="text-center pb-4">
                        <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-3">
                          <div className="w-6 h-6 bg-green-600 rounded-full"></div>
                        </div>
                        <CardTitle className="text-lg text-gray-900">Secure Payments</CardTitle>
                      </CardHeader>
                      <CardContent className="text-center">
                        <p className="text-gray-600 text-sm">
                          Your transactions are protected by blockchain technology and encrypted security protocols.
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border border-gray-200 hover:shadow-lg transition-shadow duration-200">
                      <CardHeader className="text-center pb-4">
                        <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-3">
                          <TrendingUp className="w-6 h-6 text-blue-600" />
                        </div>
                        <CardTitle className="text-lg text-gray-900">Low Fees</CardTitle>
                      </CardHeader>
                      <CardContent className="text-center">
                        <p className="text-gray-600 text-sm">
                          Enjoy minimal transaction fees powered by Polygon network's efficient infrastructure.
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border border-gray-200 hover:shadow-lg transition-shadow duration-200">
                      <CardHeader className="text-center pb-4">
                        <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-3">
                          <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-bold">₹</span>
                          </div>
                        </div>
                        <CardTitle className="text-lg text-gray-900">Multi-Currency</CardTitle>
                      </CardHeader>
                      <CardContent className="text-center">
                        <p className="text-gray-600 text-sm">
                          Support for MATIC, INR, and other popular cryptocurrencies for flexible payments.
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Stats Section */}
                  <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-8">
                    <div className="text-center mb-6">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Trusted by Travelers</h3>
                      <p className="text-gray-600">Join thousands of users who trust JharkhandSetu for their travel payments</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
                      <div>
                        <div className="text-2xl font-bold text-green-600">10K+</div>
                        <div className="text-sm text-gray-600">Active Users</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-blue-600">₹50L+</div>
                        <div className="text-sm text-gray-600">Total Transactions</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-purple-600">500+</div>
                        <div className="text-sm text-gray-600">Partner Hotels</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-orange-600">99.9%</div>
                        <div className="text-sm text-gray-600">Uptime</div>
                      </div>
                    </div>
                  </div>

                  {/* Getting Started */}
                  <Card className="border border-gray-200">
                    <CardHeader>
                      <CardTitle className="text-gray-900">Getting Started</CardTitle>
                      <CardDescription className="text-gray-600">
                        Follow these simple steps to start using your wallet
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">1</div>
                          <div>
                            <div className="font-medium text-gray-900">Connect Your Wallet</div>
                            <div className="text-sm text-gray-600">Click the "Connect Wallet" button in the top right corner</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">2</div>
                          <div>
                            <div className="font-medium text-gray-900">Choose Your Provider</div>
                            <div className="text-sm text-gray-600">Select from MetaMask, Coinbase, or other supported wallets</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">3</div>
                          <div>
                            <div className="font-medium text-gray-900">Start Booking</div>
                            <div className="text-sm text-gray-600">Make instant payments for hotels, guides, and experiences</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    {/* Total Balance Card */}
                    <Card className="bg-gradient-to-br from-blue-500 to-green-500 text-white border-0">
                      <CardHeader className="pb-2">
                        <div className="flex items-center gap-2">
                          <WalletIcon className="w-5 h-5" />
                          <span className="text-sm opacity-90">Total Balance</span>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold">₹{userBalance.total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
                      </CardContent>
                    </Card>

                    {/* MATIC Balance Card */}
                    <Card className="bg-gray-800 text-white border-0">
                      <CardHeader className="pb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center text-xs">M</div>
                          <span className="text-sm opacity-90">MATIC Balance</span>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{userBalance.matic.toFixed(2)} MATIC</div>
                      </CardContent>
                    </Card>

                    {/* INR Balance Card */}
                    <Card className="bg-gray-800 text-white border-0">
                      <CardHeader className="pb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-xs">₹</div>
                          <span className="text-sm opacity-90">INR Balance</span>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">₹{userBalance.inr.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Staking Card and My Assets */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    <div className="lg:col-span-1">
                      <Card className="bg-gradient-to-br from-purple-600 to-purple-800 text-white border-0 h-full">
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="w-6 h-6" />
                            Stake Your MATIC on Polygon
                          </CardTitle>
                          <CardDescription className="text-purple-100">
                            Earn staking rewards directly in your wallet!
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <Button className="bg-green-600 hover:bg-green-700 text-white font-medium">
                            Get Started
                          </Button>
                        </CardContent>
                      </Card>
                    </div>

                    {/* My Assets */}
                    <div className="lg:col-span-2">
                      <Card className="bg-white border border-gray-200">
                        <CardHeader>
                          <CardTitle className="text-gray-900">My Assets</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            {assets.map((asset, index) => (
                              <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-gray-100">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-lg">
                                    {asset.icon}
                                  </div>
                                  <div>
                                    <div className="font-medium text-gray-900">{asset.name}</div>
                                    <div className="text-sm text-gray-500">{asset.symbol}</div>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="font-medium text-gray-900">{asset.amount} {asset.symbol}</div>
                                  <div className="text-sm text-gray-500">₹{asset.value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>

                  {/* Transaction History */}
                  <Card className="bg-white border border-gray-200">
                    <CardHeader>
                      <CardTitle className="text-gray-900">Transaction History</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b border-gray-200">
                              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Details</th>
                              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Amount</th>
                              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">TxID</th>
                              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {transactions.map((tx, index) => (
                              <tr key={index} className="border-b border-gray-100">
                                <td className="py-4 px-4">
                                  <div className="flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                      tx.type === 'payment' ? 'bg-red-100' : 'bg-green-100'
                                    }`}>
                                      {tx.type === 'payment' ? (
                                        <TrendingUp className="w-4 h-4 text-red-600 rotate-180" />
                                      ) : (
                                        <TrendingDown className="w-4 h-4 text-green-600 rotate-180" />
                                      )}
                                    </div>
                                    <div>
                                      <div className="font-medium text-gray-900">
                                        {tx.type === 'payment' ? 'Payment' : 'Deposit'}
                                      </div>
                                      <div className="text-sm text-gray-500">{tx.description}</div>
                                    </div>
                                  </div>
                                </td>
                                <td className="py-4 px-4">
                                  <span className={`font-medium ${
                                    tx.amount > 0 ? 'text-green-600' : 'text-red-600'
                                  }`}>
                                    {tx.amount > 0 ? '+' : ''}{tx.amount} {tx.currency}
                                  </span>
                                </td>
                                <td className="py-4 px-4">
                                  <span className="text-sm text-purple-600 font-mono">{tx.id}</span>
                                </td>
                                <td className="py-4 px-4">
                                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                                    Completed
                                  </Badge>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>
                </>
              )}
            </TabsContent>

            <TabsContent value="deposit">
              <Card className="bg-white border border-gray-200">
                <CardHeader>
                  <CardTitle className="text-gray-900">Deposit Funds</CardTitle>
                  <CardDescription className="text-gray-600">Add funds to your wallet</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-700">Amount to Deposit</label>
                      <div className="relative">
                        <input
                          type="number"
                          placeholder="0.00"
                          value={depositAmount}
                          onChange={(e) => setDepositAmount(e.target.value)}
                          className="w-full p-3 border border-gray-300 rounded-lg pl-8 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        />
                        <span className="absolute left-3 top-3 text-gray-500">₹</span>
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full bg-green-600 hover:bg-green-700 text-white py-3"
                      onClick={handleDeposit}
                      disabled={!depositAmount || parseFloat(depositAmount) <= 0}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Deposit ₹{depositAmount || '0.00'}
                    </Button>
                    
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <p className="text-sm text-green-800">
                        💡 Enter an amount above and click deposit to add funds to your wallet. Changes will be reflected instantly in your overview.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="withdraw">
              <Card className="bg-white border border-gray-200">
                <CardHeader>
                  <CardTitle className="text-gray-900">Withdraw Funds</CardTitle>
                  <CardDescription className="text-gray-600">Withdraw funds from your wallet</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-700">Amount to Withdraw</label>
                      <div className="relative">
                        <input
                          type="number"
                          placeholder="0.00"
                          value={withdrawAmount}
                          onChange={(e) => setWithdrawAmount(e.target.value)}
                          max={userBalance.total}
                          className="w-full p-3 border border-gray-300 rounded-lg pl-8 focus:ring-2 focus:ring-red-500 focus:border-red-500"
                        />
                        <span className="absolute left-3 top-3 text-gray-500">₹</span>
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        Available balance: ₹{userBalance.total.toLocaleString()}
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full bg-red-600 hover:bg-red-700 text-white py-3"
                      onClick={handleWithdraw}
                      disabled={!withdrawAmount || parseFloat(withdrawAmount) <= 0 || parseFloat(withdrawAmount) > userBalance.total}
                    >
                      <Minus className="h-4 w-4 mr-2" />
                      Withdraw ₹{withdrawAmount || '0.00'}
                    </Button>
                    
                    <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                      <p className="text-sm text-orange-800">
                        ⚠️ Enter an amount to withdraw. Make sure you have sufficient balance. Changes will be reflected instantly in your overview.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="summary">
              <Card className="bg-white border border-gray-200">
                <CardHeader>
                  <CardTitle className="text-gray-900">Account Summary</CardTitle>
                  <CardDescription className="text-gray-600">Overview of your wallet activity</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 border border-gray-200 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900">₹{userBalance.total.toLocaleString('en-IN')}</div>
                      <div className="text-sm text-gray-600">Total Balance</div>
                    </div>
                    <div className="text-center p-4 border border-gray-200 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900">{transactions.length}</div>
                      <div className="text-sm text-gray-600">Total Transactions</div>
                    </div>
                    <div className="text-center p-4 border border-gray-200 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900">{assets.length}</div>
                      <div className="text-sm text-gray-600">Assets Held</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Wallet;