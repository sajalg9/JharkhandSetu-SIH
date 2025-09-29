import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { 
  Shield, 
  Users, 
  MapPin, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  BarChart3,
  Settings,
  UserCheck,
  FileText,
  Eye,
  Plus,
  Home,
  LogOut,
  Database,
  Bell,
  Lock,
  Mail,
  Server,
  RefreshCw,
  Save,
  EyeOff,
  Brain,
  Zap,
  Sparkles,
  Calendar,
  Star,
  Download,
  Activity,
  Search,
  Ban,
  Trash2,
  Globe,
  Target,
  Lightbulb,
  Send,
  DollarSign,
  Award
} from 'lucide-react';

const AdminDashboard = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState<'dashboard' | 'settings' | 'reports' | 'users'>('dashboard');

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleHome = () => {
    navigate('/');
  };

  const adminStats = [
    {
      title: 'Total Users',
      value: '1,247',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      change: '+12% this month'
    },
    {
      title: 'Active Tours',
      value: '89',
      icon: MapPin,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      change: '23 new this week'
    },
    {
      title: 'Verified Guides',
      value: '156',
      icon: UserCheck,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      change: '8 pending approval'
    },
    {
      title: 'Revenue',
      value: '₹2.4L',
      icon: TrendingUp,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      change: '+18% vs last month'
    }
  ];

  const pendingApprovals = [
    {
      type: 'Guide Application',
      name: 'Rajesh Kumar',
      location: 'Ranchi',
      date: '2 hours ago',
      status: 'pending'
    },
    {
      type: 'Tour Listing',
      name: 'Tribal Heritage Walk',
      location: 'Khunti',
      date: '5 hours ago',
      status: 'pending'
    },
    {
      type: 'Content Report',
      name: 'Inappropriate Review',
      location: 'Dhanbad',
      date: '1 day ago',
      status: 'urgent'
    }
  ];

  const recentActivities = [
    {
      action: 'New user registration',
      user: 'Priya Sharma',
      time: '10 minutes ago',
      type: 'user'
    },
    {
      action: 'Guide verified',
      user: 'Amit Gupta',
      time: '1 hour ago',
      type: 'verification'
    },
    {
      action: 'Tour completed',
      user: 'Hundru Falls Adventure',
      time: '2 hours ago',
      type: 'tour'
    },
    {
      action: 'Content moderated',
      user: 'Review flagged',
      time: '3 hours ago',
      type: 'moderation'
    }
  ];

  const systemAlerts = [
    {
      type: 'warning',
      message: 'Server response time increased by 15%',
      time: '30 minutes ago'
    },
    {
      type: 'info',
      message: 'Scheduled maintenance on Oct 30, 2:00 AM',
      time: '2 hours ago'
    },
    {
      type: 'success',
      message: 'Database backup completed successfully',
      time: '6 hours ago'
    }
  ];

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'info':
        return <Clock className="h-4 w-4 text-blue-600" />;
      default:
        return <AlertTriangle className="h-4 w-4 text-gray-600" />;
    }
  };

  // Embedded System Settings Component
  const SystemSettingsView = () => {
    const [settings, setSettings] = useState({
      maintenanceMode: false,
      autoBackup: true,
      enableNotifications: true,
      publicRegistration: true,
      twoFactorAuth: true,
      passwordExpiry: false,
      sessionTimeout: true,
      ipWhitelist: false,
      emailVerification: true,
      phoneVerification: false,
      gdprCompliance: true,
      apiRateLimit: true,
      sslEnabled: true,
      backupFrequency: 'daily',
      logRetention: '30',
      maxFileSize: '10',
    });

    const [isLoading, setIsLoading] = useState(false);

    const handleSettingChange = (key: string, value: boolean | string) => {
      setSettings(prev => ({ ...prev, [key]: value }));
    };

    const handleSaveSettings = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsLoading(false);
      alert('Settings saved successfully!');
    };

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <Settings className="h-6 w-6 mr-3 text-blue-600" />
            System Settings
          </h2>
          <Button 
            className="bg-blue-600 hover:bg-blue-700" 
            onClick={handleSaveSettings}
            disabled={isLoading}
          >
            {isLoading ? (
              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Save className="h-4 w-4 mr-2" />
            )}
            Save Changes
          </Button>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Security & Authentication */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 rounded-t-lg">
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2 text-green-600" />
                Security & Authentication
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border">
                <div>
                  <h3 className="font-medium text-gray-900">Two-Factor Authentication</h3>
                  <p className="text-sm text-gray-600">Enhanced security for admin accounts</p>
                </div>
                <Switch
                  checked={settings.twoFactorAuth}
                  onCheckedChange={(checked) => handleSettingChange('twoFactorAuth', checked)}
                />
              </div>
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border">
                <div>
                  <h3 className="font-medium text-gray-900">Session Timeout</h3>
                  <p className="text-sm text-gray-600">Auto logout inactive users</p>
                </div>
                <Switch
                  checked={settings.sessionTimeout}
                  onCheckedChange={(checked) => handleSettingChange('sessionTimeout', checked)}
                />
              </div>
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border">
                <div>
                  <h3 className="font-medium text-gray-900">IP Whitelist</h3>
                  <p className="text-sm text-gray-600">Restrict access by IP address</p>
                </div>
                <Switch
                  checked={settings.ipWhitelist}
                  onCheckedChange={(checked) => handleSettingChange('ipWhitelist', checked)}
                />
              </div>
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-lg border border-red-200">
                <div>
                  <h3 className="font-medium text-red-700 flex items-center">
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    Maintenance Mode
                  </h3>
                  <p className="text-sm text-red-600">Disable public access</p>
                </div>
                <Switch
                  checked={settings.maintenanceMode}
                  onCheckedChange={(checked) => handleSettingChange('maintenanceMode', checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* User Management & Verification */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-t-lg">
              <CardTitle className="flex items-center">
                <Users className="h-5 w-5 mr-2 text-purple-600" />
                User Management
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border">
                <div>
                  <h3 className="font-medium text-gray-900">Public Registration</h3>
                  <p className="text-sm text-gray-600">Allow new user signups</p>
                </div>
                <Switch
                  checked={settings.publicRegistration}
                  onCheckedChange={(checked) => handleSettingChange('publicRegistration', checked)}
                />
              </div>
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border">
                <div>
                  <h3 className="font-medium text-gray-900">Email Verification</h3>
                  <p className="text-sm text-gray-600">Require email confirmation</p>
                </div>
                <Switch
                  checked={settings.emailVerification}
                  onCheckedChange={(checked) => handleSettingChange('emailVerification', checked)}
                />
              </div>
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border">
                <div>
                  <h3 className="font-medium text-gray-900">Phone Verification</h3>
                  <p className="text-sm text-gray-600">SMS verification for guides</p>
                </div>
                <Switch
                  checked={settings.phoneVerification}
                  onCheckedChange={(checked) => handleSettingChange('phoneVerification', checked)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Max File Upload Size (MB)</label>
                <select 
                  value={settings.maxFileSize}
                  onChange={(e) => handleSettingChange('maxFileSize', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                >
                  <option value="5">5 MB</option>
                  <option value="10">10 MB</option>
                  <option value="20">20 MB</option>
                  <option value="50">50 MB</option>
                </select>
              </div>
            </CardContent>
          </Card>

          {/* System Configuration */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-t-lg">
              <CardTitle className="flex items-center">
                <Server className="h-5 w-5 mr-2 text-blue-600" />
                System Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Backup Frequency</label>
                <select 
                  value={settings.backupFrequency}
                  onChange={(e) => handleSettingChange('backupFrequency', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="hourly">Hourly</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Log Retention (Days)</label>
                <select 
                  value={settings.logRetention}
                  onChange={(e) => handleSettingChange('logRetention', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="7">7 Days</option>
                  <option value="30">30 Days</option>
                  <option value="90">90 Days</option>
                  <option value="365">1 Year</option>
                </select>
              </div>
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border">
                <div>
                  <h3 className="font-medium text-gray-900">Auto Backup</h3>
                  <p className="text-sm text-gray-600">Automated database backups</p>
                </div>
                <Switch
                  checked={settings.autoBackup}
                  onCheckedChange={(checked) => handleSettingChange('autoBackup', checked)}
                />
              </div>
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border">
                <div>
                  <h3 className="font-medium text-gray-900">API Rate Limiting</h3>
                  <p className="text-sm text-gray-600">Prevent API abuse</p>
                </div>
                <Switch
                  checked={settings.apiRateLimit}
                  onCheckedChange={(checked) => handleSettingChange('apiRateLimit', checked)}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* System Status Dashboard */}
        <Card className="shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-t-lg">
            <CardTitle className="flex items-center">
              <Activity className="h-5 w-5 mr-2 text-emerald-600" />
              System Status & Monitoring
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
              <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border">
                <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-700">Server Status</p>
                <p className="text-lg font-bold text-green-600">Online</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border">
                <Database className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-700">Database</p>
                <p className="text-lg font-bold text-blue-600">Connected</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg border">
                <Clock className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-700">Uptime</p>
                <p className="text-lg font-bold text-purple-600">99.9%</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-lg border">
                <TrendingUp className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-700">Response Time</p>
                <p className="text-lg font-bold text-orange-600">1.2s</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button className="flex items-center justify-center" variant="outline">
                <RefreshCw className="h-4 w-4 mr-2" />
                Clear Cache
              </Button>
              <Button className="flex items-center justify-center" variant="outline">
                <Database className="h-4 w-4 mr-2" />
                Backup Now
              </Button>
              <Button className="flex items-center justify-center" variant="outline">
                <FileText className="h-4 w-4 mr-2" />
                View Logs
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  // Manage Users Component
  const ManageUsersView = () => {
    const [activeTab, setActiveTab] = useState('tourists');
    const [searchQuery, setSearchQuery] = useState('');
    const [tourists, setTourists] = useState([
      { id: 1, name: 'Raj Sharma', email: 'raj@example.com', phone: '+91 9876543210', status: 'active', joinDate: '2024-01-15', bookings: 5, verified: true },
      { id: 2, name: 'Priya Singh', email: 'priya@example.com', phone: '+91 9876543211', status: 'active', joinDate: '2024-02-20', bookings: 3, verified: true },
      { id: 3, name: 'Amit Kumar', email: 'amit@example.com', phone: '+91 9876543212', status: 'suspended', joinDate: '2024-01-10', bookings: 0, verified: false },
    ]);
    const [guides, setGuides] = useState([
      { id: 1, name: 'Sunita Devi', email: 'sunita@example.com', phone: '+91 9876543213', status: 'verified', rating: 4.8, experience: '5 years', location: 'Ranchi', pendingVerification: false, languages: ['Hindi', 'English'] },
      { id: 2, name: 'Ramesh Oraon', email: 'ramesh@example.com', phone: '+91 9876543214', status: 'pending', rating: 0, experience: '2 years', location: 'Jamshedpur', pendingVerification: true, languages: ['Hindi', 'Santhali'] },
      { id: 3, name: 'Kiran Munda', email: 'kiran@example.com', phone: '+91 9876543215', status: 'verified', rating: 4.5, experience: '3 years', location: 'Dhanbad', pendingVerification: false, languages: ['Hindi', 'English', 'Mundari'] },
    ]);

    const handleDeleteUser = (id: number, type: 'tourist' | 'guide') => {
      const confirmation = window.confirm(`Are you sure you want to delete this ${type}? This action cannot be undone.`);
      if (confirmation) {
        if (type === 'tourist') {
          setTourists(prev => prev.filter(user => user.id !== id));
        } else {
          setGuides(prev => prev.filter(guide => guide.id !== id));
        }
        alert(`${type.charAt(0).toUpperCase() + type.slice(1)} deleted successfully.`);
      }
    };

    const handleVerifyGuide = (id: number) => {
      setGuides(prev => prev.map(guide => 
        guide.id === id 
          ? { ...guide, status: 'verified', pendingVerification: false }
          : guide
      ));
      alert('Guide verified successfully!');
    };

    const handleSuspendUser = (id: number, type: 'tourist' | 'guide') => {
      if (type === 'tourist') {
        setTourists(prev => prev.map(user => 
          user.id === id 
            ? { ...user, status: user.status === 'active' ? 'suspended' : 'active' }
            : user
        ));
      } else {
        setGuides(prev => prev.map(guide => 
          guide.id === id 
            ? { ...guide, status: guide.status === 'verified' ? 'suspended' : 'verified' }
            : guide
        ));
      }
    };

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <Users className="h-6 w-6 mr-3 text-blue-600" />
            Manage Users
          </h2>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 w-64"
              />
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
          <button
            onClick={() => setActiveTab('tourists')}
            className={`px-6 py-2 rounded-md font-medium transition-all ${
              activeTab === 'tourists'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <Users className="h-4 w-4 inline mr-2" />
            Tourists ({tourists.length})
          </button>
          <button
            onClick={() => setActiveTab('guides')}
            className={`px-6 py-2 rounded-md font-medium transition-all ${
              activeTab === 'guides'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <MapPin className="h-4 w-4 inline mr-2" />
            Guides ({guides.length})
          </button>
        </div>

        {/* Tourists Tab */}
        {activeTab === 'tourists' && (
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center">
                  <Users className="h-5 w-5 mr-2 text-blue-600" />
                  Tourist Management
                </span>
                <Badge className="bg-blue-100 text-blue-700">
                  {tourists.filter(t => t.status === 'active').length} Active
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">User Details</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Contact</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Activity</th>
                      <th className="text-right py-3 px-4 font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tourists.filter(tourist => 
                      tourist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      tourist.email.toLowerCase().includes(searchQuery.toLowerCase())
                    ).map((tourist) => (
                      <tr key={tourist.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div>
                            <div className="font-medium text-gray-900">{tourist.name}</div>
                            <div className="text-sm text-gray-500">ID: #{tourist.id}</div>
                            <div className="text-xs text-gray-400">Joined: {tourist.joinDate}</div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-sm">
                            <div className="text-gray-900">{tourist.email}</div>
                            <div className="text-gray-500">{tourist.phone}</div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex flex-col space-y-1">
                            <Badge className={
                              tourist.status === 'active' 
                                ? 'bg-green-100 text-green-700' 
                                : 'bg-red-100 text-red-700'
                            }>
                              {tourist.status}
                            </Badge>
                            {tourist.verified && (
                              <Badge className="bg-blue-100 text-blue-700 text-xs">
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Verified
                              </Badge>
                            )}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-sm text-gray-600">
                            <div>{tourist.bookings} bookings</div>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <div className="flex items-center justify-end space-x-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleSuspendUser(tourist.id, 'tourist')}
                              className={tourist.status === 'active' ? 'text-orange-600 hover:text-orange-700' : 'text-green-600 hover:text-green-700'}
                            >
                              {tourist.status === 'active' ? (
                                <>
                                  <Ban className="h-3 w-3 mr-1" />
                                  Suspend
                                </>
                              ) : (
                                <>
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Activate
                                </>
                              )}
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDeleteUser(tourist.id, 'tourist')}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-3 w-3 mr-1" />
                              Delete
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Guides Tab */}
        {activeTab === 'guides' && (
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2 text-green-600" />
                  Guide Management
                </span>
                <div className="flex space-x-2">
                  <Badge className="bg-green-100 text-green-700">
                    {guides.filter(g => g.status === 'verified').length} Verified
                  </Badge>
                  <Badge className="bg-yellow-100 text-yellow-700">
                    {guides.filter(g => g.pendingVerification).length} Pending
                  </Badge>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Guide Details</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Contact & Location</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Experience & Rating</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                      <th className="text-right py-3 px-4 font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {guides.filter(guide => 
                      guide.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      guide.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      guide.location.toLowerCase().includes(searchQuery.toLowerCase())
                    ).map((guide) => (
                      <tr key={guide.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div>
                            <div className="font-medium text-gray-900">{guide.name}</div>
                            <div className="text-sm text-gray-500">ID: #{guide.id}</div>
                            <div className="text-xs text-gray-400 flex items-center mt-1">
                              <Globe className="h-3 w-3 mr-1" />
                              {guide.languages.join(', ')}
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-sm">
                            <div className="text-gray-900">{guide.email}</div>
                            <div className="text-gray-500">{guide.phone}</div>
                            <div className="text-gray-500 flex items-center mt-1">
                              <MapPin className="h-3 w-3 mr-1" />
                              {guide.location}
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-sm">
                            <div className="text-gray-900">{guide.experience}</div>
                            {guide.rating > 0 && (
                              <div className="flex items-center mt-1">
                                <Star className="h-3 w-3 text-yellow-400 mr-1" />
                                <span className="text-gray-600">{guide.rating}/5</span>
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex flex-col space-y-1">
                            <Badge className={
                              guide.status === 'verified' 
                                ? 'bg-green-100 text-green-700' 
                                : guide.status === 'pending'
                                ? 'bg-yellow-100 text-yellow-700'
                                : 'bg-red-100 text-red-700'
                            }>
                              {guide.status}
                            </Badge>
                            {guide.pendingVerification && (
                              <Badge className="bg-orange-100 text-orange-700 text-xs">
                                <Clock className="h-3 w-3 mr-1" />
                                Needs Review
                              </Badge>
                            )}
                          </div>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <div className="flex items-center justify-end space-x-2">
                            {guide.pendingVerification && (
                              <Button
                                size="sm"
                                onClick={() => handleVerifyGuide(guide.id)}
                                className="bg-green-600 hover:bg-green-700 text-white"
                              >
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Verify
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleSuspendUser(guide.id, 'guide')}
                              className={guide.status === 'verified' ? 'text-orange-600 hover:text-orange-700' : 'text-green-600 hover:text-green-700'}
                            >
                              {guide.status === 'verified' ? (
                                <>
                                  <Ban className="h-3 w-3 mr-1" />
                                  Suspend
                                </>
                              ) : (
                                <>
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Activate
                                </>
                              )}
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDeleteUser(guide.id, 'guide')}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-3 w-3 mr-1" />
                              Delete
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    );
  };

  // Enhanced Generate Report Component
  const GenerateReportView = () => {
    const [reportType, setReportType] = useState('comprehensive');
    const [isGenerating, setIsGenerating] = useState(false);
    const [reportGenerated, setReportGenerated] = useState(false);

    const handleGenerateReport = async () => {
      setIsGenerating(true);
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsGenerating(false);
      setReportGenerated(true);
    };

    const aiInsights = [
      {
        title: 'Rising Eco-Tourism Demand',
        description: 'AI detected a 34% increase in nature-based tour bookings.',
        confidence: 92,
        type: 'growth'
      },
      {
        title: 'Weekend Booking Surge',
        description: 'Weekend bookings are 67% higher than weekdays.',
        confidence: 88,
        type: 'opportunity'
      }
    ];

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <BarChart3 className="h-6 w-6 mr-3 text-purple-600" />
            AI-Powered Reports
          </h2>
          <div className="flex items-center px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
            <Brain className="h-4 w-4 mr-2" />
            AI Enhanced
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Report Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Report Type</label>
                <select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                >
                  <option value="comprehensive">Comprehensive Analytics</option>
                  <option value="user-behavior">User Behavior</option>
                  <option value="revenue">Revenue Analysis</option>
                  <option value="ai-insights">AI Insights</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Date Range</label>
                <select className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500">
                  <option>Last 30 days</option>
                  <option>Last 3 months</option>
                  <option>Last 6 months</option>
                  <option>Last year</option>
                </select>
              </div>
              <Button
                onClick={handleGenerateReport}
                disabled={isGenerating}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Zap className="h-4 w-4 mr-2" />
                    Generate Report
                  </>
                )}
              </Button>
              {reportGenerated && (
                <Button variant="outline" className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              )}
            </CardContent>
          </Card>

          <div className="lg:col-span-2 space-y-6">
            {reportGenerated ? (
              <>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Users className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                      <p className="text-xl font-bold">12,847</p>
                      <p className="text-sm text-gray-600">Total Users</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Calendar className="h-6 w-6 text-green-600 mx-auto mb-2" />
                      <p className="text-xl font-bold">3,456</p>
                      <p className="text-sm text-gray-600">Bookings</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <TrendingUp className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                      <p className="text-xl font-bold">₹4.5L</p>
                      <p className="text-sm text-gray-600">Revenue</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Star className="h-6 w-6 text-yellow-600 mx-auto mb-2" />
                      <p className="text-xl font-bold">4.6</p>
                      <p className="text-sm text-gray-600">Avg Rating</p>
                    </CardContent>
                  </Card>
                </div>

                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Brain className="h-5 w-5 mr-2 text-purple-600" />
                      AI-Generated Insights
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {aiInsights.map((insight, index) => (
                      <div key={index} className="p-4 rounded-lg border border-gray-200 bg-gradient-to-r from-gray-50 to-white">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold text-gray-900 flex items-center">
                            <TrendingUp className="h-4 w-4 text-green-500 mr-2" />
                            {insight.title}
                          </h3>
                          <div className="flex items-center px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                            <Zap className="h-3 w-3 mr-1" />
                            {insight.confidence}%
                          </div>
                        </div>
                        <p className="text-gray-600 text-sm">{insight.description}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card className="shadow-lg">
                <CardContent className="p-12 text-center">
                  <div className="mx-auto w-24 h-24 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center mb-6">
                    <Brain className="h-12 w-12 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">AI-Powered Analytics Ready</h3>
                  <p className="text-gray-600">
                    Configure your report settings and generate intelligent insights powered by machine learning.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-900 flex items-center mb-6">
            <Shield className="h-6 w-6 mr-2 text-purple-600" />
            Admin Panel
          </h2>
          
          {/* Admin Actions */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wider mb-3">
              Quick Actions
            </h3>
            <Button 
              className={`w-full justify-start ${activeView === 'dashboard' ? 'bg-purple-600 text-white' : 'bg-purple-600 hover:bg-purple-700'}`}
              onClick={() => setActiveView('dashboard')}
            >
              <BarChart3 className="h-4 w-4 mr-3" />
              Dashboard
            </Button>
            <Button 
              className={`w-full justify-start ${activeView === 'settings' ? 'bg-blue-600 text-white' : ''}`}
              variant={activeView === 'settings' ? 'default' : 'outline'}
              onClick={() => setActiveView('settings')}
            >
              <Settings className="h-4 w-4 mr-3" />
              System Settings
            </Button>
            <Button 
              className={`w-full justify-start ${activeView === 'reports' ? 'bg-blue-600 text-white' : ''}`}
              variant={activeView === 'reports' ? 'default' : 'outline'}
              onClick={() => setActiveView('reports')}
            >
              <FileText className="h-4 w-4 mr-3" />
              Generate Report
            </Button>
            <Button 
              className={`w-full justify-start ${activeView === 'users' ? 'bg-green-600 text-white' : ''}`}
              variant={activeView === 'users' ? 'default' : 'outline'}
              onClick={() => setActiveView('users')}
            >
              <UserCheck className="h-4 w-4 mr-3" />
              Manage Users
            </Button>
          </div>

          {/* System Alerts */}
          <div className="mt-8">
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wider mb-3">
              System Alerts
            </h3>
            <div className="space-y-3">
              {systemAlerts.map((alert, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  {getAlertIcon(alert.type)}
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">{alert.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Top Header */}
        <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">
                Welcome back, Admin {currentUser?.profile?.firstName || currentUser?.username}
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                Administrator
              </Badge>
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                System Online
              </Badge>
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleHome}
                className="flex items-center"
              >
                <Home className="h-4 w-4 mr-2" />
                Home
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleLogout}
                className="flex items-center text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {/* Conditional Rendering Based on Active View */}
          {activeView === 'settings' && <SystemSettingsView />}
          {activeView === 'reports' && <GenerateReportView />}
          {activeView === 'users' && <ManageUsersView />}
          
          {activeView === 'dashboard' && (
            <>
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {adminStats.map((stat, index) => {
                  const IconComponent = stat.icon;
                  return (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-2">
                          <div className={`p-3 rounded-full ${stat.bgColor}`}>
                            <IconComponent className={`h-6 w-6 ${stat.color}`} />
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                            <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                          </div>
                        </div>
                        <p className="text-xs text-gray-500">{stat.change}</p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </>
          )}

          {activeView === 'dashboard' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Pending Approvals */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Clock className="h-5 w-5 mr-2" />
                      Pending Approvals
                      <Badge variant="destructive" className="ml-2">
                        {pendingApprovals.length}
                      </Badge>
                    </CardTitle>
                    <CardDescription>
                      Items requiring your attention
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {pendingApprovals.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded-full ${
                              item.status === 'urgent' ? 'bg-red-100' : 'bg-yellow-100'
                            }`}>
                              {item.status === 'urgent' ? (
                                <AlertTriangle className="h-4 w-4 text-red-600" />
                              ) : (
                                <Clock className="h-4 w-4 text-yellow-600" />
                              )}
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{item.type}</p>
                              <p className="text-sm text-gray-600">{item.name}</p>
                              <p className="text-xs text-gray-500">{item.location} • {item.date}</p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline" className="text-green-600 hover:bg-green-50">
                              <CheckCircle className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline" className="text-red-600 hover:bg-red-50">
                              <XCircle className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button className="w-full mt-4" variant="outline">
                      View All Pending Items
                    </Button>
                  </CardContent>
                </Card>

                {/* Recent Activities */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <BarChart3 className="h-5 w-5 mr-2" />
                      Recent Platform Activity
                    </CardTitle>
                    <CardDescription>
                      Latest user and system activities
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentActivities.map((activity, index) => (
                        <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                          <div className={`p-2 rounded-full ${
                            activity.type === 'user' ? 'bg-blue-100' :
                            activity.type === 'verification' ? 'bg-green-100' :
                            activity.type === 'tour' ? 'bg-purple-100' : 'bg-yellow-100'
                          }`}>
                            {activity.type === 'user' ? <Users className="h-4 w-4 text-blue-600" /> :
                             activity.type === 'verification' ? <UserCheck className="h-4 w-4 text-green-600" /> :
                             activity.type === 'tour' ? <MapPin className="h-4 w-4 text-purple-600" /> :
                             <Shield className="h-4 w-4 text-yellow-600" />}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-gray-900">{activity.action}</p>
                            <p className="text-xs text-gray-600">{activity.user}</p>
                          </div>
                          <span className="text-xs text-gray-500">{activity.time}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Admin Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button 
                      className="w-full justify-start" 
                      variant="outline"
                      onClick={() => setActiveView('settings')}
                    >
                      <Settings className="h-4 w-4 mr-2" />
                      System Settings
                    </Button>
                    <Button 
                      className="w-full justify-start" 
                      variant="outline"
                      onClick={() => setActiveView('reports')}
                    >
                      <FileText className="h-4 w-4 mr-2" />
                      Generate Report
                    </Button>
                    <Button 
                      className="w-full justify-start" 
                      variant="outline"
                      onClick={() => setActiveView('users')}
                    >
                      <UserCheck className="h-4 w-4 mr-2" />
                      Manage Users
                    </Button>
                  </CardContent>
                </Card>

                {/* System Alerts */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center">
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      System Alerts
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {systemAlerts.map((alert, index) => (
                        <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                          {getAlertIcon(alert.type)}
                          <div className="flex-1">
                            <p className="text-sm text-gray-900">{alert.message}</p>
                            <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Stats */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Platform Health</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Server Uptime</span>
                        <span className="text-sm font-medium text-green-600">99.9%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Active Sessions</span>
                        <span className="text-sm font-medium">247</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Response Time</span>
                        <span className="text-sm font-medium">1.2s</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Error Rate</span>
                        <span className="text-sm font-medium text-green-600">0.02%</span>
                      </div>
                      
                      <div className="pt-3 border-t">
                        <p className="text-sm font-medium text-gray-700 mb-2">Database Usage</p>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{ width: '68%' }}></div>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">68% of 50GB used</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;