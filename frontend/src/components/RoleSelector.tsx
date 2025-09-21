import React from 'react';
import { Users, MapPin, Shield } from 'lucide-react';

interface RoleSelectorProps {
  selectedRole: string;
  onRoleChange: (role: string) => void;
  className?: string;
  showAdminRole?: boolean; // Add prop to control admin role visibility
}

const roles = [
  {
    id: 'tourist',
    label: 'Tourist',
    description: 'Explore and discover amazing places in Jharkhand',
    icon: MapPin,
    color: 'bg-blue-500 hover:bg-blue-600',
    bgColor: 'bg-blue-50 border-blue-200',
    textColor: 'text-blue-700',
    selectedBg: 'bg-blue-100 border-blue-400'
  },
  {
    id: 'guide',
    label: 'Tour Guide',
    description: 'Share your expertise and guide travelers',
    icon: Users,
    color: 'bg-green-500 hover:bg-green-600',
    bgColor: 'bg-green-50 border-green-200',
    textColor: 'text-green-700',
    selectedBg: 'bg-green-100 border-green-400'
  },
  {
    id: 'admin',
    label: 'Administrator',
    description: 'Manage platform content and users (Authorization required)',
    icon: Shield,
    color: 'bg-purple-500 hover:bg-purple-600',
    bgColor: 'bg-purple-50 border-purple-200',
    textColor: 'text-purple-700',
    selectedBg: 'bg-purple-100 border-purple-400'
  }
];

export default function RoleSelector({ selectedRole, onRoleChange, className = '', showAdminRole = true }: RoleSelectorProps) {
  // Filter roles based on showAdminRole prop
  const availableRoles = showAdminRole ? roles : roles.filter(role => role.id !== 'admin');
  
  return (
    <div className={`space-y-4 ${className}`}>
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-900 mb-1">Choose Your Role</h3>
        <p className="text-sm text-gray-600">Select how you'll be using Jharkhand Setu</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {availableRoles.map((role) => {
          const IconComponent = role.icon;
          const isSelected = selectedRole === role.id;
          
          return (
            <button
              key={role.id}
              type="button"
              onClick={() => onRoleChange(role.id)}
              className={`relative p-4 rounded-xl border-2 transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                isSelected
                  ? `${role.selectedBg} ring-2 ring-offset-2 ring-blue-400`
                  : `${role.bgColor} hover:shadow-md`
              }`}
            >
              <div className="flex flex-col items-center space-y-3">
                <div className={`p-3 rounded-full ${role.color} text-white shadow-lg`}>
                  <IconComponent className="h-6 w-6" />
                </div>
                <div className="text-center">
                  <h4 className={`font-semibold ${role.textColor} text-sm`}>{role.label}</h4>
                  <p className="text-xs text-gray-600 mt-1 leading-tight">{role.description}</p>
                </div>
              </div>
              
              {isSelected && (
                <div className="absolute top-2 right-2">
                  <div className="h-3 w-3 bg-blue-500 rounded-full ring-2 ring-white shadow-sm"></div>
                </div>
              )}
            </button>
          );
        })}
      </div>
      
      <div className="text-center">
        <p className="text-xs text-gray-500">
          You can change your role later in your profile settings
        </p>
      </div>
    </div>
  );
}