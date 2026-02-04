import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { useGetConsultantsQuery, useGetProjectsQuery, useCreateAllocationMutation } from '../services/api';
import CustomPicker from './CustomPicker';
import SimpleDateTimePicker from './CustomDateTimePicker';

interface FormData {
  consultantId: string;
  projectId: string;
  startTime: Date;
  endTime: Date;
}

export default function AllocationForm() {
  const { control, handleSubmit, reset, formState: { errors } } = useForm<FormData>();
  const [createAllocation, { isLoading: isCreating }] = useCreateAllocationMutation();

  const { data: consultantsData, error: consultantsError } = useGetConsultantsQuery({ page: 1, limit: 50 }, {
    refetchOnMountOrArgChange: true
  });
  const { data: projectsData, error: projectsError } = useGetProjectsQuery({ page: 1, limit: 50 }, {
    refetchOnMountOrArgChange: true
  });

  const consultantOptions = consultantsData?.data.map(c => ({
    label: `${c.firstName} ${c.lastName}`,
    value: c.id
  })) || [];

  const projectOptions = projectsData?.data.map(p => ({
    label: p.name,
    value: p.id
  })) || [];

  const onSubmit = async (data: FormData) => {
    try {
      const payload = {
        consultantId: data.consultantId,
        projectId: data.projectId,
        startTime: data.startTime.toISOString(),
        endTime: data.endTime.toISOString(),
      };
      await createAllocation(payload).unwrap();
      Alert.alert('Éxito', 'Asignación creada correctamente');
      reset();
    } catch (error) {
      console.log('Error creating allocation:', error);
      const errorMessage = error?.data?.message || error?.message || 'Error desconocido';
      Alert.alert('Error', `No se pudo crear la asignación: ${errorMessage}`);
    }
  };

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-4">
        <Text className="text-xl font-bold text-gray-900 mb-6">Nueva Asignación</Text>

        {/* Consultor */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-gray-700 mb-2">Consultor *</Text>
          <Controller
            control={control}
            name="consultantId"
            rules={{ required: 'Selecciona un consultor' }}
            render={({ field: { onChange, value } }) => (
              <CustomPicker
                options={consultantOptions}
                value={value}
                onValueChange={onChange}
                placeholder="Seleccionar consultor"
              />
            )}
          />
          {errors.consultantId && (
            <Text className="text-red-500 text-sm mt-1">{errors.consultantId.message}</Text>
          )}
        </View>

        {/* Proyecto */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-gray-700 mb-2">Proyecto *</Text>
          <Controller
            control={control}
            name="projectId"
            rules={{ required: 'Selecciona un proyecto' }}
            render={({ field: { onChange, value } }) => (
              <CustomPicker
                options={projectOptions}
                value={value}
                onValueChange={onChange}
                placeholder="Seleccionar proyecto"
              />
            )}
          />
          {errors.projectId && (
            <Text className="text-red-500 text-sm mt-1">{errors.projectId.message}</Text>
          )}
        </View>

        {/* Fecha y hora de inicio */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-gray-700 mb-2">Fecha y hora de inicio *</Text>
          <Controller
            control={control}
            name="startTime"
            rules={{ required: 'Selecciona la fecha y hora de inicio' }}
            render={({ field: { onChange, value } }) => (
              <SimpleDateTimePicker
                value={value}
                onChange={onChange}
                placeholder="Seleccionar fecha y hora de inicio"
              />
            )}
          />
          {errors.startTime && (
            <Text className="text-red-500 text-sm mt-1">{errors.startTime.message}</Text>
          )}
        </View>

        {/* Fecha y hora de fin */}
        <View className="mb-6">
          <Text className="text-sm font-medium text-gray-700 mb-2">Fecha y hora de fin *</Text>
          <Controller
            control={control}
            name="endTime"
            rules={{ required: 'Selecciona la fecha y hora de fin' }}
            render={({ field: { onChange, value } }) => (
              <SimpleDateTimePicker
                value={value}
                onChange={onChange}
                placeholder="Seleccionar fecha y hora de fin"
              />
            )}
          />
          {errors.endTime && (
            <Text className="text-red-500 text-sm mt-1">{errors.endTime.message}</Text>
          )}
        </View>

        {/* Botón */}
        <TouchableOpacity
          className={`py-3 px-6 rounded-lg ${isCreating ? 'bg-gray-400' : 'bg-blue-600'}`}
          onPress={handleSubmit(onSubmit)}
          disabled={isCreating}
        >
          {isCreating ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white text-center font-semibold">Crear Asignación</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
