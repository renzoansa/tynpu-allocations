import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, FlatList } from 'react-native';

interface Option {
  label: string;
  value: string;
}

interface CustomPickerProps {
  options: Option[];
  value?: string;
  onValueChange: (value: string) => void;
  placeholder: string;
}

export default function CustomPicker({ options, value, onValueChange, placeholder }: CustomPickerProps) {
  const [isVisible, setIsVisible] = useState(false);

  const selectedOption = options.find(option => option.value === value);

  const handleSelect = (selectedValue: string) => {
    onValueChange(selectedValue);
    setIsVisible(false);
  };

  return (
    <>
      <TouchableOpacity
        className="bg-white border border-gray-300 rounded-lg p-3"
        onPress={() => setIsVisible(true)}
      >
        <Text className={selectedOption ? 'text-gray-900' : 'text-gray-500'}>
          {selectedOption ? selectedOption.label : placeholder}
        </Text>
      </TouchableOpacity>

      <Modal visible={isVisible} transparent animationType="slide">
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white rounded-t-lg max-h-96">
            <View className="p-4 border-b border-gray-200">
              <Text className="text-lg font-semibold text-center">{placeholder}</Text>
              <TouchableOpacity
                className="absolute right-4 top-4"
                onPress={() => setIsVisible(false)}
              >
                <Text className="text-blue-600 font-medium">Cerrar</Text>
              </TouchableOpacity>
            </View>
            
            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  className="p-4 border-b border-gray-100"
                  onPress={() => handleSelect(item.value)}
                >
                  <Text className={`${item.value === value ? 'text-blue-600 font-medium' : 'text-gray-900'}`}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    </>
  );
}
