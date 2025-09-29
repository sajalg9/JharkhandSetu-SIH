import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { 
  Wallet as WalletIcon, 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Plus,
  Minus,
  TrendingUp,
  Eye,
  EyeOff,
  Copy,
  ExternalLink,
  Layers,
  ChevronDown
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface Transaction {
  id: string;
  type: 'deposit' | 'payment' | 'refund' | 'transfer';
  amount: number;
  currency: string;
  description: string;
  timestamp: Date;
  status: 'completed' | 'pending' | 'failed';
  txId?: string;
}

interface Asset {
  name: string;
  symbol: string;
  balance: number;
  value: number;
  change24h?: number;
  icon: string;
}

const Wallet: React.FC = () => {
  const [totalBalance, setTotalBalance] = useState(100500.75);
  const [maticBalance, setMaticBalance] = useState(125.50);
  const [inrBalance, setInrBalance] = useState(10250.75);
  const [isBalanceVisible, setIsBalanceVisible] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'deposit' | 'withdraw' | 'summary'>('overview');
  const [depositAmount, setDepositAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [connectedWallet, setConnectedWallet] = useState<string | null>(null);
  const [showPinDialog, setShowPinDialog] = useState(false);
  const [pinValue, setPinValue] = useState('');
  const [pendingAction, setPendingAction] = useState<'deposit' | 'withdraw' | null>(null);
  const [pendingAmount, setPendingAmount] = useState('');

  const walletOptions = [
    { name: 'MetaMask', icon: '🦊', description: 'Connect using MetaMask' },
    { name: 'WalletConnect', icon: '🔗', description: 'Scan QR code with your wallet' },
    { name: 'Coinbase Wallet', icon: '🟦', description: 'Connect to Coinbase Wallet' },
    { name: 'Trust Wallet', icon: '🔵', description: 'Connect using Trust Wallet' },
  ];
  
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '1',
      type: 'payment',
      amount: -25.5,
      currency: 'MATIC',
      description: 'Hotel Booking',
      timestamp: new Date('2024-01-15'),
      status: 'completed',
      txId: '0x123...a4f6'
    },
    {
      id: '2',
      type: 'deposit',
      amount: 151,
      currency: 'MATIC',
      description: 'From Exchange',
      timestamp: new Date('2024-01-14'),
      status: 'completed',
      txId: '0x456...b3d1'
    },
    {
      id: '3',
      type: 'refund',
      amount: 15.75,
      currency: 'MATIC',
      description: 'Cancelled Tour',
      timestamp: new Date('2024-01-13'),
      status: 'completed',
      txId: '0x789...c2e4'
    }
  ]);

  const [assets, setAssets] = useState<Asset[]>([
    {
      name: 'Polygon',
      symbol: 'MATIC',
      balance: 125.50,
      value: 30250.00,
      change24h: 5.2,
      icon: '🟣'
    },
    {
      name: 'Indian Rupee',
      symbol: 'INR',
      balance: 10250.75,
      value: 10250.75,
      change24h: -0.1,
      icon: '🇮🇳'
    }
  ]);

  const handleDeposit = () => {
    if (!depositAmount || parseFloat(depositAmount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid deposit amount",
        variant: "destructive"
      });
      return;
    }

    // Show PIN verification dialog
    setPendingAction('deposit');
    setPendingAmount(depositAmount);
    setShowPinDialog(true);
  };

  const processDeposit = (amount: number) => {
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: 'deposit',
      amount: amount,
      currency: 'MATIC',
      description: 'Wallet Deposit',
      timestamp: new Date(),
      status: 'pending',
      txId: `0x${Math.random().toString(16).substr(2, 8)}...${Math.random().toString(16).substr(2, 4)}`
    };

    setTransactions(prev => [newTransaction, ...prev]);
    setMaticBalance(prev => prev + amount);
    setTotalBalance(prev => prev + (amount * 241)); // Assuming 1 MATIC = 241 INR
    setDepositAmount('');

    // Simulate transaction confirmation
    setTimeout(() => {
      setTransactions(prev => 
        prev.map(tx => 
          tx.id === newTransaction.id 
            ? { ...tx, status: 'completed' as const }
            : tx
        )
      );
      toast({
        title: "Deposit Successful",
        description: `${amount} MATIC has been added to your wallet`,
      });
    }, 3000);

    toast({
      title: "Deposit Initiated",
      description: "Your deposit is being processed...",
    });
  };

  const handleWithdraw = () => {
    if (!withdrawAmount || parseFloat(withdrawAmount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid withdrawal amount",
        variant: "destructive"
      });
      return;
    }

    const amount = parseFloat(withdrawAmount);
    if (amount > maticBalance) {
      toast({
        title: "Insufficient Balance",
        description: "You don't have enough MATIC to withdraw",
        variant: "destructive"
      });
      return;
    }

    // Show PIN verification dialog
    setPendingAction('withdraw');
    setPendingAmount(withdrawAmount);
    setShowPinDialog(true);
  };

  const processWithdraw = (amount: number) => {
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: 'payment',
      amount: -amount,
      currency: 'MATIC',
      description: 'Wallet Withdrawal',
      timestamp: new Date(),
      status: 'completed',
      txId: `0x${Math.random().toString(16).substr(2, 8)}...${Math.random().toString(16).substr(2, 4)}`
    };

    setTransactions(prev => [newTransaction, ...prev]);
    setMaticBalance(prev => prev - amount);
    setTotalBalance(prev => prev - (amount * 241));
    setWithdrawAmount('');

    toast({
      title: "Withdrawal Successful",
      description: `${amount} MATIC has been withdrawn from your wallet`,
    });
  };

  const copyTxId = (txId: string) => {
    navigator.clipboard.writeText(txId);
    toast({
      title: "Copied",
      description: "Transaction ID copied to clipboard",
    });
  };

  const handleWalletConnect = (walletName: string) => {
    // Simulate wallet connection
    setTimeout(() => {
      setIsWalletConnected(true);
      setConnectedWallet(walletName);
      toast({
        title: "Wallet Connected",
        description: `Successfully connected to ${walletName}`,
      });
    }, 1000);

    toast({
      title: "Connecting...",
      description: `Connecting to ${walletName}`,
    });
  };

  const handleWalletDisconnect = () => {
    setIsWalletConnected(false);
    setConnectedWallet(null);
    toast({
      title: "Wallet Disconnected",
      description: "Your wallet has been disconnected",
    });
  };

  const handlePinSubmit = () => {
    // Simple PIN validation (in real app, this should be properly secured)
    if (pinValue.length !== 4 || !/^\d{4}$/.test(pinValue)) {
      toast({
        title: "Invalid PIN",
        description: "Please enter a valid 4-digit PIN",
        variant: "destructive"
      });
      return;
    }

    // Simulate PIN verification (in real app, verify against backend)
    const correctPin = '1234'; // Demo PIN
    if (pinValue !== correctPin) {
      toast({
        title: "Incorrect PIN",
        description: "The PIN you entered is incorrect",
        variant: "destructive"
      });
      setPinValue('');
      return;
    }

    // PIN verified, process the transaction
    const amount = parseFloat(pendingAmount);
    if (pendingAction === 'deposit') {
      processDeposit(amount);
    } else if (pendingAction === 'withdraw') {
      processWithdraw(amount);
    }

    // Reset states
    setShowPinDialog(false);
    setPinValue('');
    setPendingAction(null);
    setPendingAmount('');
  };

  const handlePinCancel = () => {
    setShowPinDialog(false);
    setPinValue('');
    setPendingAction(null);
    setPendingAmount('');
  };

  const getTransactionIcon = (type: Transaction['type']) => {
    switch (type) {
      case 'deposit':
      case 'refund':
        return <ArrowDownLeft className="h-4 w-4 text-green-500" />;
      case 'payment':
        return <ArrowUpRight className="h-4 w-4 text-red-500" />;
      case 'transfer':
        return <ArrowUpRight className="h-4 w-4 text-blue-500" />;
      default:
        return <CreditCard className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: Transaction['status']) => {
    switch (status) {
      case 'completed':
        return <Badge variant="secondary" className="bg-green-100 text-green-700">Completed</Badge>;
      case 'pending':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-700">Pending</Badge>;
      case 'failed':
        return <Badge variant="destructive">Failed</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-white p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <WalletIcon className="h-8 w-8 text-gray-800" />
            <h1 className="text-3xl font-bold text-gray-800">My Wallet</h1>
          </div>
          <div className="flex items-center space-x-2">
            <Badge className="bg-green-500 text-white">Polygon Network</Badge>
            {isWalletConnected ? (
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className="bg-green-100 text-green-700">
                  Connected: {connectedWallet}
                </Badge>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={handleWalletDisconnect}
                >
                  Disconnect
                </Button>
              </div>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="default" size="sm" className="bg-green-600 hover:bg-green-700">
                    Connect Wallet
                    <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56">
                  {walletOptions.map((wallet) => (
                    <DropdownMenuItem
                      key={wallet.name}
                      onClick={() => handleWalletConnect(wallet.name)}
                      className="flex items-center space-x-3 p-3 cursor-pointer"
                    >
                      <span className="text-2xl">{wallet.icon}</span>
                      <div className="flex-1">
                        <div className="font-medium">{wallet.name}</div>
                        <div className="text-sm text-gray-500">{wallet.description}</div>
                      </div>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'deposit', label: 'Deposit' },
            { id: 'withdraw', label: 'Withdraw' },
            { id: 'summary', label: 'Summary' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as 'overview' | 'deposit' | 'withdraw' | 'summary')}
              className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Total Balance Card */}
            <Card className="bg-gradient-to-br from-blue-600 to-purple-600 border-0 text-white">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-medium">Total Balance</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsBalanceVisible(!isBalanceVisible)}
                    className="text-white hover:bg-white/20"
                  >
                    {isBalanceVisible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-1">
                  {isBalanceVisible ? `₹${totalBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '••••••'}
                </div>
                <div className="text-blue-100 text-sm">
                  ~${(totalBalance / 83).toFixed(2)} USD
                </div>
              </CardContent>
            </Card>

            {/* MATIC Balance */}
            <Card className="bg-white border-gray-200 shadow-md">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium flex items-center text-gray-800">
                  <Layers className="h-5 w-5 mr-2 text-purple-600" />
                  MATIC Balance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold mb-1 text-gray-800">
                  {isBalanceVisible ? `${maticBalance.toFixed(2)} MATIC` : '••••••'}
                </div>
                <div className="text-gray-600 text-sm">
                  ≈ ₹{(maticBalance * 241).toLocaleString('en-IN')}
                </div>
              </CardContent>
            </Card>

            {/* Assets Distribution */}
            <Card className="bg-white border-gray-200 shadow-md">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium text-gray-800">Assets Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {assets.map((asset, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{asset.icon}</span>
                        <div>
                          <div className="font-medium text-gray-800">{asset.symbol}</div>
                          <div className="text-sm text-gray-600">{asset.name}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-gray-800">{asset.balance.toFixed(2)}</div>
                        <div className="text-sm text-gray-600">
                          ₹{asset.value.toLocaleString('en-IN')}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Staking Card */}
            <Card className="lg:col-span-1 bg-gradient-to-br from-purple-600 to-pink-600 border-0 text-white">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Layers className="h-5 w-5 mr-2" />
                  Stake Your MATIC
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-purple-100 mb-4">
                  Earn staking rewards directly in your wallet!
                </p>
                <Button variant="secondary" className="w-full">
                  Get Started
                </Button>
              </CardContent>
            </Card>

            {/* My Assets */}
            <Card className="lg:col-span-2 bg-white border-gray-200 shadow-md">
              <CardHeader>
                <CardTitle className="text-gray-800">My Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {assets.map((asset, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
                          <span className="text-lg">{asset.icon}</span>
                        </div>
                        <div>
                          <div className="font-medium text-gray-800">{asset.name}</div>
                          <div className="text-sm text-gray-600">{asset.symbol}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-gray-800">
                          {asset.balance.toFixed(2)} {asset.symbol}
                        </div>
                        <div className="text-sm text-gray-600">
                          ≈ ₹{asset.value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

          </div>
        )}

        {/* Deposit Tab */}
        {activeTab === 'deposit' && (
          <div className="max-w-2xl mx-auto">
            <Card className="bg-white border-gray-200 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center text-gray-800">
                  <Plus className="h-5 w-5 mr-2 text-green-600" />
                  Deposit Funds
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">Amount (MATIC)</label>
                  <Input
                    type="number"
                    placeholder="Enter amount to deposit"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    className="bg-white border-gray-300 text-gray-800"
                  />
                  {depositAmount && (
                    <div className="text-sm text-gray-600 mt-1">
                      ≈ ₹{(parseFloat(depositAmount) * 241).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </div>
                  )}
                </div>
                
                <div className="grid grid-cols-4 gap-2">
                  {[10, 25, 50, 100].map((amount) => (
                    <Button
                      key={amount}
                      variant="outline"
                      size="sm"
                      onClick={() => setDepositAmount(amount.toString())}
                      className="border-gray-300 text-gray-700 hover:bg-gray-50"
                    >
                      {amount}
                    </Button>
                  ))}
                </div>

                <Button 
                  onClick={handleDeposit}
                  className="w-full bg-green-600 hover:bg-green-700"
                  disabled={!depositAmount || parseFloat(depositAmount) <= 0}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Deposit MATIC
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Withdraw Tab */}
        {activeTab === 'withdraw' && (
          <div className="max-w-2xl mx-auto">
            <Card className="bg-white border-gray-200 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center text-gray-800">
                  <Minus className="h-5 w-5 mr-2 text-red-600" />
                  Withdraw Funds
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Available Balance</div>
                  <div className="text-xl font-bold text-gray-800">{maticBalance.toFixed(2)} MATIC</div>
                  <div className="text-sm text-gray-600">
                    ≈ ₹{(maticBalance * 241).toLocaleString('en-IN')}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">Amount (MATIC)</label>
                  <Input
                    type="number"
                    placeholder="Enter amount to withdraw"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    className="bg-white border-gray-300 text-gray-800"
                    max={maticBalance}
                  />
                  {withdrawAmount && (
                    <div className="text-sm text-gray-600 mt-1">
                      ≈ ₹{(parseFloat(withdrawAmount) * 241).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </div>
                  )}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setWithdrawAmount(maticBalance.toString())}
                  className="border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  Max: {maticBalance.toFixed(2)} MATIC
                </Button>

                <Button 
                  onClick={handleWithdraw}
                  className="w-full bg-red-600 hover:bg-red-700"
                  disabled={!withdrawAmount || parseFloat(withdrawAmount) <= 0 || parseFloat(withdrawAmount) > maticBalance}
                >
                  <Minus className="h-4 w-4 mr-2" />
                  Withdraw MATIC
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Summary Tab */}
        {activeTab === 'summary' && (
          <Card className="bg-white border-gray-200 shadow-md">
            <CardHeader>
              <CardTitle className="text-gray-800">Transaction History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-4 gap-4 text-sm font-medium text-gray-600 pb-2 border-b border-gray-200">
                  <div>Details</div>
                  <div>Amount</div>
                  <div>TxID</div>
                  <div>Status</div>
                </div>
                
                {transactions.map((transaction) => (
                  <div key={transaction.id} className="grid grid-cols-4 gap-4 items-center py-3 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      {getTransactionIcon(transaction.type)}
                      <div>
                        <div className="font-medium capitalize text-gray-800">{transaction.description}</div>
                        <div className="text-sm text-gray-600">
                          {transaction.timestamp.toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    
                    <div className={`font-medium ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {transaction.amount > 0 ? '+' : ''}{transaction.amount} {transaction.currency}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {transaction.txId && (
                        <>
                          <span className="text-sm text-blue-600 font-mono">{transaction.txId}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyTxId(transaction.txId!)}
                            className="h-6 w-6 p-0 text-gray-600 hover:text-gray-800"
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                        </>
                      )}
                    </div>
                    
                    <div>{getStatusBadge(transaction.status)}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* PIN Verification Dialog */}
        <Dialog open={showPinDialog} onOpenChange={setShowPinDialog}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center text-gray-800">
                🔒 Security Verification
              </DialogTitle>
              <DialogDescription>
                Please enter your 4-digit PIN to confirm this {pendingAction} of {pendingAmount} MATIC.
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700">
                  Enter PIN
                </label>
                <Input
                  type="password"
                  placeholder="••••"
                  value={pinValue}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, ''); // Only allow digits
                    if (value.length <= 4) {
                      setPinValue(value);
                    }
                  }}
                  maxLength={4}
                  className="text-center text-2xl tracking-widest bg-white border-gray-300 focus:border-green-500 focus:ring-green-500"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handlePinSubmit();
                    }
                  }}
                />
                <div className="text-xs text-gray-500 mt-1">
                  Demo PIN: 1234
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <div className="flex items-center">
                  <span className="text-yellow-600 mr-2">⚠️</span>
                  <div className="text-sm text-yellow-700">
                    <strong>Security Notice:</strong> This PIN verification ensures that only you can authorize transactions from your wallet.
                  </div>
                </div>
              </div>
            </div>

            <DialogFooter className="gap-2">
              <Button
                variant="outline"
                onClick={handlePinCancel}
                className="border-gray-300 text-gray-700"
              >
                Cancel
              </Button>
              <Button
                onClick={handlePinSubmit}
                className="bg-green-600 hover:bg-green-700"
                disabled={pinValue.length !== 4}
              >
                Verify & {pendingAction === 'deposit' ? 'Deposit' : 'Withdraw'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

      </div>
    </div>
  );
};

export default Wallet;