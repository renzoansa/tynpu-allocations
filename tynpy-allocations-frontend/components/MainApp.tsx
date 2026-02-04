import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import ConsultantsList from './ConsultantsList';
import ProjectsList from './ProjectsList';
import AllocationForm from './AllocationForm';

export default function MainApp() {
  const [activeTab, setActiveTab] = useState<'consultants' | 'projects' | 'allocate'>('consultants');

  return (
    <View className="flex-1 bg-gray-50">
      <StatusBar style="auto" />
      
      {/* Header */}
      <View className="bg-blue-600 pt-12 pb-4 px-4">
        <Text className="text-white text-2xl font-bold text-center">TynpuAllocations</Text>
      </View>

      {/* Tabs */}
      <View className="flex-row bg-white border-b border-gray-200">
        <TouchableOpacity
          className={`flex-1 py-4 ${activeTab === 'consultants' ? 'border-b-2 border-blue-600' : ''}`}
          onPress={() => setActiveTab('consultants')}
        >
          <Text className={`text-center font-medium ${activeTab === 'consultants' ? 'text-blue-600' : 'text-gray-600'}`}>
            Consultores
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          className={`flex-1 py-4 ${activeTab === 'projects' ? 'border-b-2 border-blue-600' : ''}`}
          onPress={() => setActiveTab('projects')}
        >
          <Text className={`text-center font-medium ${activeTab === 'projects' ? 'text-blue-600' : 'text-gray-600'}`}>
            Proyectos
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          className={`flex-1 py-4 ${activeTab === 'allocate' ? 'border-b-2 border-blue-600' : ''}`}
          onPress={() => setActiveTab('allocate')}
        >
          <Text className={`text-center font-medium ${activeTab === 'allocate' ? 'text-blue-600' : 'text-gray-600'}`}>
            Asignar
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View className="flex-1">
        {activeTab === 'consultants' && <ConsultantsList />}
        {activeTab === 'projects' && <ProjectsList />}
        {activeTab === 'allocate' && <AllocationForm />}
      </View>
    </View>
  );
}
