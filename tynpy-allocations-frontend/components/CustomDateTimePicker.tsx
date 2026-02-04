import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';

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
  const [show, setShow] = useState(false);

  const handleChange = (event: any, selectedDate?: Date) => {
    setShow(false);
    if (selectedDate) {
      onChange(selectedDate);
    }
  };

  const showDateTimePicker = () => {
    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value: value || new Date(),
        onChange: (event, selectedDate) => {
          if (selectedDate) {
            onChange(selectedDate);
          }
        },
        mode: 'datetime',
        is24Hour: true,
      });
    } else {
      setShow(true);
    }
  };

  const formatDateTime = (date: Date) => {
    return date.toLocaleString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <View>
      <TouchableOpacity
        className="bg-white border border-gray-300 rounded-lg p-3"
        onPress={showDateTimePicker}
      >
        <Text className={value ? 'text-gray-900' : 'text-gray-500'}>
          {value ? formatDateTime(value) : placeholder}
        </Text>
      </TouchableOpacity>

      {show && Platform.OS === 'ios' && (
        <DateTimePicker
          value={value || new Date()}
          mode="datetime"
          is24Hour={true}
          onChange={handleChange}
        />
      )}
    </View>
  );
}
