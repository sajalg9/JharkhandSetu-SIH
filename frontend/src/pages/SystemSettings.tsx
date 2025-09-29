import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { 
  Settings, 
  Database, 
  Shield, 
  Bell, 
  Globe, 
  Palette, 
  Server,
  Mail,
  Lock,
  Users,
  FileText,
  RefreshCw,
  Save,
  ArrowLeft,
  Eye,
  EyeOff
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SystemSettings: React.FC = () => {
  const navigate = useNavigate();
  
  // State for various settings
  const [settings, setSettings] = useState({
    // General Settings
    maintenanceMode: false,
    autoBackup: true,
    enableNotifications: true,
    publicRegistration: true,
    
    // Security Settings
    twoFactorAuth: true,
    passwordExpiry: false,
    sessionTimeout: true,
    ipWhitelist: false,
    
    // Performance Settings
    cacheEnabled: true,
    compressionEnabled: true,
    cdnEnabled: false,
    
    // Email Settings
    emailNotifications: true,
    marketingEmails: false,
    systemAlerts: true,
  });

  const [showApiKey, setShowApiKey] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSettingChange = (key: string, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSaveSettings = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    alert('Settings saved successfully!');
  };

  const handleResetToDefaults = () => {
    if (window.confirm('Are you sure you want to reset all settings to defaults?')) {
      setSettings({
        maintenanceMode: false,
        autoBackup: true,
        enableNotifications: true,
        publicRegistration: true,
        twoFactorAuth: true,
        passwordExpiry: false,
        sessionTimeout: true,
        ipWhitelist: false,
        cacheEnabled: true,
        compressionEnabled: true,
        cdnEnabled: false,
        emailNotifications: true,
        marketingEmails: false,
        systemAlerts: true,
      });
    }
  };

  const settingsCategories = [
    {
      title: "General Settings",
      icon: Settings,
      settings: [
        {
          key: 'maintenanceMode',
          label: 'Maintenance Mode',
          description: 'Put the system in maintenance mode to prevent user access',
          danger: true
        },
        {
          key: 'autoBackup',
          label: 'Automatic Backups',
          description: 'Enable daily automatic database backups'
        },
        {
          key: 'enableNotifications',
          label: 'System Notifications',
          description: 'Enable real-time notifications for users'
        },
        {
          key: 'publicRegistration',
          label: 'Public Registration',
          description: 'Allow new users to register without admin approval'
        }
      ]
    },
    {
      title: "Security Settings",
      icon: Shield,
      settings: [
        {
          key: 'twoFactorAuth',
          label: 'Two-Factor Authentication',
          description: 'Require 2FA for all admin accounts'
        },
        {
          key: 'passwordExpiry',
          label: 'Password Expiry',
          description: 'Force users to change passwords every 90 days'
        },
        {
          key: 'sessionTimeout',
          label: 'Session Timeout',
          description: 'Automatically log out inactive users after 30 minutes'
        },
        {
          key: 'ipWhitelist',
          label: 'IP Whitelist',
          description: 'Restrict admin access to specific IP addresses'
        }
      ]
    },
    {
      title: "Performance Settings",
      icon: Server,
      settings: [
        {
          key: 'cacheEnabled',
          label: 'Enable Caching',
          description: 'Cache frequently accessed data for better performance'
        },
        {
          key: 'compressionEnabled',
          label: 'Data Compression',
          description: 'Compress API responses to reduce bandwidth usage'
        },
        {
          key: 'cdnEnabled',
          label: 'CDN Integration',
          description: 'Use Content Delivery Network for static assets'
        }
      ]
    },
    {
      title: "Email Settings",
      icon: Mail,
      settings: [
        {
          key: 'emailNotifications',
          label: 'Email Notifications',
          description: 'Send email notifications for important events'
        },
        {
          key: 'marketingEmails',
          label: 'Marketing Emails',
          description: 'Allow marketing emails to be sent to users'
        },
        {
          key: 'systemAlerts',
          label: 'System Alerts',
          description: 'Send critical system alerts via email'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/admin-dashboard')}
                className="mr-4"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
              <div className="flex items-center">
                <Settings className="h-6 w-6 text-blue-600 mr-3" />
                <h1 className="text-2xl font-bold text-gray-900">System Settings</h1>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={handleResetToDefaults}
                className="flex items-center"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Reset to Defaults
              </Button>
              <Button
                onClick={handleSaveSettings}
                disabled={isLoading}
                className="flex items-center bg-blue-600 hover:bg-blue-700"
              >
                {isLoading ? (
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Save className="h-4 w-4 mr-2" />
                )}
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Settings Categories */}
          <div className="lg:col-span-2 space-y-6">
            {settingsCategories.map((category, categoryIndex) => {
              const IconComponent = category.icon;
              return (
                <Card key={categoryIndex} className="shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center text-lg">
                      <IconComponent className="h-5 w-5 mr-3 text-blue-600" />
                      {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {category.settings.map((setting) => (
                      <div
                        key={setting.key}
                        className={`flex items-center justify-between p-4 rounded-lg border ${
                          setting.danger 
                            ? 'border-red-200 bg-red-50' 
                            : 'border-gray-200 bg-gray-50'
                        } hover:shadow-sm transition-shadow`}
                      >
                        <div className="flex-1">
                          <div className="flex items-center">
                            <h3 className={`font-medium ${
                              setting.danger ? 'text-red-700' : 'text-gray-900'
                            }`}>
                              {setting.label}
                            </h3>
                            {setting.danger && (
                              <span className="ml-2 px-2 py-1 text-xs bg-red-100 text-red-600 rounded-full">
                                Danger
                              </span>
                            )}
                          </div>
                          <p className={`text-sm mt-1 ${
                            setting.danger ? 'text-red-600' : 'text-gray-600'
                          }`}>
                            {setting.description}
                          </p>
                        </div>
                        <Switch
                          checked={settings[setting.key as keyof typeof settings]}
                          onCheckedChange={(checked) => handleSettingChange(setting.key, checked)}
                          className="ml-4"
                        />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* System Info Sidebar */}
          <div className="space-y-6">
            {/* API Configuration */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Lock className="h-5 w-5 mr-3 text-green-600" />
                  API Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">API Key</label>
                  <div className="flex items-center mt-1">
                    <input
                      type={showApiKey ? 'text' : 'password'}
                      value="sk-jharkhand-setu-2025-admin-key-v1"
                      readOnly
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md bg-gray-100 text-sm"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowApiKey(!showApiKey)}
                      className="rounded-l-none border-l-0"
                    >
                      {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Rate Limit</label>
                  <input
                    type="text"
                    value="1000 requests/hour"
                    readOnly
                    className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md bg-gray-100 text-sm"
                  />
                </div>
                <Button className="w-full" variant="outline">
                  Regenerate API Key
                </Button>
              </CardContent>
            </Card>

            {/* System Status */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Database className="h-5 w-5 mr-3 text-blue-600" />
                  System Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Server Status</span>
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                    Online
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Database</span>
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                    Connected
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Last Backup</span>
                  <span className="text-sm font-medium">2 hours ago</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Uptime</span>
                  <span className="text-sm font-medium">15 days, 3 hours</span>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Users className="h-5 w-5 mr-3 text-purple-600" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  View System Logs
                </Button>
                <Button className="w-full" variant="outline">
                  <Database className="h-4 w-4 mr-2" />
                  Backup Database
                </Button>
                <Button className="w-full" variant="outline">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Clear Cache
                </Button>
                <Button className="w-full" variant="outline">
                  <Bell className="h-4 w-4 mr-2" />
                  Send Test Notification
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemSettings;