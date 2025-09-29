import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  BarChart3, 
  Download, 
  Calendar, 
  Filter, 
  Zap, 
  TrendingUp, 
  Users, 
  MapPin, 
  Star,
  ArrowLeft,
  RefreshCw,
  FileText,
  PieChart,
  Activity,
  Globe,
  Brain,
  Sparkles,
  Eye,
  ChevronDown,
  CheckCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ReportData {
  totalUsers: number;
  totalBookings: number;
  revenue: number;
  averageRating: number;
  topDestinations: Array<{ name: string; visits: number }>;
  monthlyTrends: Array<{ month: string; bookings: number; revenue: number }>;
}

interface AIInsight {
  id: string;
  type: 'growth' | 'decline' | 'opportunity' | 'alert';
  title: string;
  description: string;
  confidence: number;
  action?: string;
}

const GenerateReport: React.FC = () => {
  const navigate = useNavigate();
  
  const [selectedReportType, setSelectedReportType] = useState('comprehensive');
  const [selectedDateRange, setSelectedDateRange] = useState('last30days');
  const [isGenerating, setIsGenerating] = useState(false);
  const [reportGenerated, setReportGenerated] = useState(false);
  const [aiInsights, setAiInsights] = useState<AIInsight[]>([]);
  const [showPreview, setShowPreview] = useState(false);

  // Mock report data
  const [reportData] = useState<ReportData>({
    totalUsers: 12847,
    totalBookings: 3456,
    revenue: 456789,
    averageRating: 4.6,
    topDestinations: [
      { name: 'Netarhat', visits: 1234 },
      { name: 'Parasnath Hills', visits: 987 },
      { name: 'Hundru Falls', visits: 876 },
      { name: 'Deoghar', visits: 654 },
      { name: 'Ranchi', visits: 543 }
    ],
    monthlyTrends: [
      { month: 'Jan', bookings: 234, revenue: 34567 },
      { month: 'Feb', bookings: 345, revenue: 45678 },
      { month: 'Mar', bookings: 456, revenue: 56789 },
      { month: 'Apr', bookings: 567, revenue: 67890 },
      { month: 'May', bookings: 678, revenue: 78901 }
    ]
  });

  const reportTypes = [
    {
      id: 'comprehensive',
      name: 'Comprehensive Analytics',
      description: 'Complete overview of all platform metrics',
      icon: BarChart3,
      color: 'bg-blue-500'
    },
    {
      id: 'user-behavior',
      name: 'User Behavior Analysis',
      description: 'Deep dive into user engagement patterns',
      icon: Users,
      color: 'bg-green-500'
    },
    {
      id: 'revenue',
      name: 'Revenue Analysis',
      description: 'Financial performance and trends',
      icon: TrendingUp,
      color: 'bg-purple-500'
    },
    {
      id: 'destinations',
      name: 'Destination Performance',
      description: 'Popular destinations and visitor trends',
      icon: MapPin,
      color: 'bg-orange-500'
    },
    {
      id: 'ai-insights',
      name: 'AI-Powered Insights',
      description: 'Machine learning predictions and recommendations',
      icon: Brain,
      color: 'bg-pink-500'
    }
  ];

  const dateRanges = [
    { value: 'last7days', label: 'Last 7 days' },
    { value: 'last30days', label: 'Last 30 days' },
    { value: 'last90days', label: 'Last 3 months' },
    { value: 'last6months', label: 'Last 6 months' },
    { value: 'lastyear', label: 'Last year' },
    { value: 'custom', label: 'Custom range' }
  ];

  // Generate AI insights when report is generated
  useEffect(() => {
    if (reportGenerated) {
      generateAIInsights();
    }
  }, [reportGenerated]);

  const generateAIInsights = () => {
    const insights: AIInsight[] = [
      {
        id: '1',
        type: 'growth',
        title: 'Rising Eco-Tourism Demand',
        description: 'AI detected a 34% increase in nature-based tour bookings. Consider expanding eco-tourism packages.',
        confidence: 92,
        action: 'Create new eco-tourism packages'
      },
      {
        id: '2',
        type: 'opportunity',
        title: 'Weekend Booking Surge',
        description: 'Weekend bookings are 67% higher than weekdays. Implement dynamic pricing for peak periods.',
        confidence: 88,
        action: 'Implement weekend pricing strategy'
      },
      {
        id: '3',
        type: 'alert',
        title: 'Guide Availability Issue',
        description: 'AI predicts guide shortage during upcoming festival season. Recommend early recruitment.',
        confidence: 85,
        action: 'Increase guide recruitment'
      },
      {
        id: '4',
        type: 'growth',
        title: 'Mobile App Engagement',
        description: 'Mobile bookings increased by 45%. Focus marketing efforts on mobile-first experiences.',
        confidence: 94,
        action: 'Enhance mobile app features'
      }
    ];
    setAiInsights(insights);
  };

  const handleGenerateReport = async () => {
    setIsGenerating(true);
    setShowPreview(false);
    
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsGenerating(false);
    setReportGenerated(true);
    setShowPreview(true);
  };

  const handleDownloadReport = () => {
    // Simulate PDF download
    const link = document.createElement('a');
    link.href = '#';
    link.download = `jharkhand-setu-report-${selectedReportType}-${new Date().toISOString().split('T')[0]}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    alert('Report downloaded successfully!');
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'growth': return <TrendingUp className="h-5 w-5 text-green-500" />;
      case 'opportunity': return <Sparkles className="h-5 w-5 text-blue-500" />;
      case 'alert': return <Activity className="h-5 w-5 text-orange-500" />;
      default: return <Brain className="h-5 w-5 text-purple-500" />;
    }
  };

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
                <BarChart3 className="h-6 w-6 text-purple-600 mr-3" />
                <h1 className="text-2xl font-bold text-gray-900">AI-Powered Report Generator</h1>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="flex items-center px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                <Brain className="h-4 w-4 mr-2" />
                AI Enhanced
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Report Configuration */}
          <div className="space-y-6">
            {/* Report Type Selection */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Report Type
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {reportTypes.map((type) => {
                  const IconComponent = type.icon;
                  return (
                    <div
                      key={type.id}
                      className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedReportType === type.id
                          ? 'border-purple-500 bg-purple-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedReportType(type.id)}
                    >
                      <div className="flex items-center">
                        <div className={`p-2 rounded-lg ${type.color} mr-3`}>
                          <IconComponent className="h-4 w-4 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-sm">{type.name}</h3>
                          <p className="text-xs text-gray-600 mt-1">{type.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Date Range Selection */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Date Range
                </CardTitle>
              </CardHeader>
              <CardContent>
                <select
                  value={selectedDateRange}
                  onChange={(e) => setSelectedDateRange(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  {dateRanges.map((range) => (
                    <option key={range.value} value={range.value}>
                      {range.label}
                    </option>
                  ))}
                </select>
              </CardContent>
            </Card>

            {/* Generate Button */}
            <Card className="shadow-lg">
              <CardContent className="p-6">
                <Button
                  onClick={handleGenerateReport}
                  disabled={isGenerating}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="h-5 w-5 mr-2 animate-spin" />
                      AI is analyzing data...
                    </>
                  ) : (
                    <>
                      <Zap className="h-5 w-5 mr-2" />
                      Generate AI Report
                    </>
                  )}
                </Button>
                
                {reportGenerated && (
                  <div className="mt-4 space-y-2">
                    <Button
                      onClick={() => setShowPreview(!showPreview)}
                      variant="outline"
                      className="w-full"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      {showPreview ? 'Hide Preview' : 'Show Preview'}
                    </Button>
                    <Button
                      onClick={handleDownloadReport}
                      variant="outline"
                      className="w-full"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download PDF
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Report Preview & AI Insights */}
          <div className="lg:col-span-2 space-y-6">
            {!reportGenerated && (
              <Card className="shadow-lg">
                <CardContent className="p-12 text-center">
                  <div className="mx-auto w-24 h-24 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center mb-6">
                    <Brain className="h-12 w-12 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">AI-Powered Analytics Ready</h3>
                  <p className="text-gray-600 mb-6">
                    Select your report type and date range, then click "Generate AI Report" to create 
                    intelligent insights powered by machine learning algorithms.
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Pattern Recognition
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Trend Analysis
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Predictive Insights
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Smart Recommendations
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {reportGenerated && showPreview && (
              <>
                {/* Quick Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Card className="shadow-lg">
                    <CardContent className="p-4 text-center">
                      <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-gray-900">{reportData.totalUsers.toLocaleString()}</p>
                      <p className="text-sm text-gray-600">Total Users</p>
                    </CardContent>
                  </Card>
                  <Card className="shadow-lg">
                    <CardContent className="p-4 text-center">
                      <Calendar className="h-8 w-8 text-green-600 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-gray-900">{reportData.totalBookings.toLocaleString()}</p>
                      <p className="text-sm text-gray-600">Bookings</p>
                    </CardContent>
                  </Card>
                  <Card className="shadow-lg">
                    <CardContent className="p-4 text-center">
                      <TrendingUp className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-gray-900">₹{reportData.revenue.toLocaleString()}</p>
                      <p className="text-sm text-gray-600">Revenue</p>
                    </CardContent>
                  </Card>
                  <Card className="shadow-lg">
                    <CardContent className="p-4 text-center">
                      <Star className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-gray-900">{reportData.averageRating}</p>
                      <p className="text-sm text-gray-600">Avg Rating</p>
                    </CardContent>
                  </Card>
                </div>

                {/* AI Insights */}
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Brain className="h-6 w-6 text-purple-600 mr-3" />
                      AI-Generated Insights
                      <span className="ml-2 px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                        Smart Analysis
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {aiInsights.map((insight) => (
                      <div
                        key={insight.id}
                        className="p-4 rounded-lg border border-gray-200 bg-gradient-to-r from-gray-50 to-white hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center">
                            {getInsightIcon(insight.type)}
                            <h3 className="font-semibold text-gray-900 ml-2">{insight.title}</h3>
                          </div>
                          <div className="flex items-center px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                            <Zap className="h-3 w-3 mr-1" />
                            {insight.confidence}% confidence
                          </div>
                        </div>
                        <p className="text-gray-600 text-sm mb-3">{insight.description}</p>
                        {insight.action && (
                          <Button size="sm" variant="outline" className="text-xs">
                            <Sparkles className="h-3 w-3 mr-1" />
                            {insight.action}
                          </Button>
                        )}
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Top Destinations */}
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <MapPin className="h-5 w-5 text-orange-600 mr-2" />
                      Top Destinations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {reportData.topDestinations.map((destination, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center">
                            <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                              {index + 1}
                            </div>
                            <span className="font-medium">{destination.name}</span>
                          </div>
                          <span className="text-sm text-gray-600">{destination.visits.toLocaleString()} visits</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenerateReport;