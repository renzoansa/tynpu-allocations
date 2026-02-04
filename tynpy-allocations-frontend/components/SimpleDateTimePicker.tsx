import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';

interface CustomDateTimePickerProps {
  value?: Date;
  onChange: (date: Date) => void;
  placeholder: string;
}

export default function CustomDateTimePicker({ 
  value, 
  onChange, 
  placeholder
}: CustomDateTimePickerProps) {
  const [showInputs, setShowInputs] = useState(false);

  const formatDateTime = (date: Date) => {
    return date.toLocaleString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const setQuickDate = (type: 'now' | 'tomorrow' | 'endday') => {
    let newDate = new Date();
    
    switch (type) {
      case 'now':
        break;
      case 'tomorrow':
        newDate.setDate(newDate.getDate() + 1);
        newDate.setHours(9, 0, 0, 0);
        break;
      case 'endday':
        newDate.setHours(18, 0, 0, 0);
        break;
    }
    
    onChange(newDate);
  };

  return (
    <View>
      <TouchableOpacity
        className="bg-white border border-gray-300 rounded-lg p-3 mb-2"
        onPress={() => setShowInputs(!showInputs)}
      >
        <Text className={value ? 'text-gray-900' : 'text-gray-500'}>
          {value ? formatDateTime(value) : placeholder}
        </Text>
      </TouchableOpacity>

      <View className="flex-row gap-2">
        <TouchableOpacity
          className="bg-blue-100 px-3 py-2 rounded flex-1"
          onPress={() => setQuickDate('now')}
        >
          <Text className="text-blue-700 text-center text-xs">Ahora</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          className="bg-green-100 px-3 py-2 rounded flex-1"
          onPress={() => setQuickDate('tomorrow')}
        >
          <Text className="text-green-700 text-center text-xs">Mañana 9AM</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          className="bg-orange-100 px-3 py-2 rounded flex-1"
          onPress={() => setQuickDate('endday')}
        >
          <Text className="text-orange-700 text-center text-xs">Hoy 6PM</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
