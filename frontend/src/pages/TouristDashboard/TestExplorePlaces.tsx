import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const TestExplorePlaces: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 p-6">
      <div className="max-w-7xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Test - Explore Places Component</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <h2 className="text-2xl font-bold text-green-600 mb-4">
                ✅ Component Loading Successfully!
              </h2>
              <p className="text-gray-600">
                This is a test version to verify the component loads correctly.
              </p>
              <div className="mt-6 space-y-2">
                <p><strong>Status:</strong> Component rendered without errors</p>
                <p><strong>Route:</strong> /TouristDashboard/explore-places</p>
                <p><strong>Next:</strong> Add map functionality</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TestExplorePlaces;