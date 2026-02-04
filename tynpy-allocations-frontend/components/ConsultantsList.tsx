import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { useGetConsultantsQuery } from '../services/api';
import type { Consultant } from '../types';

export default function ConsultantsList() {
  const [page, setPage] = useState(1);
  const [allConsultants, setAllConsultants] = useState<Consultant[]>([]);
  
  const { data, isLoading, isFetching, error } = useGetConsultantsQuery({ page, limit: 10 });

  React.useEffect(() => {
    if (data?.data) {
      if (page === 1) {
        setAllConsultants(data.data);
      } else {
        setAllConsultants(prev => [...prev, ...data.data]);
      }
    }
  }, [data, page, isLoading, isFetching, error]);

  const loadMore = useCallback(() => {
    if (!isFetching && data && allConsultants.length < data.total) {
      setPage(prev => prev + 1);
    }
  }, [isFetching, data, allConsultants.length]);

  const renderConsultant = ({ item }: { item: Consultant }) => (
    <View className="bg-white mx-4 mb-3 p-4 rounded-lg shadow-sm border border-gray-100">
      <Text className="text-lg font-semibold text-gray-900">
        {item.firstName} {item.lastName}
      </Text>
      <Text className="text-gray-600 mt-1">{item.email.value}</Text>
      <Text className="text-xs text-gray-400 mt-2">
        ID: {item.id}
      </Text>
    </View>
  );

  const renderFooter = () => {
    if (!isFetching) return null;
    return (
      <View className="py-4">
        <ActivityIndicator size="small" color="#2563eb" />
      </View>
    );
  };

  if (isLoading && page === 1) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" color="#2563eb" />
        <Text className="mt-2 text-gray-600">Cargando consultores...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 justify-center items-center p-4">
        <Text className="text-red-600 text-center mb-4">
          Error al cargar consultores: {error.status === 'FETCH_ERROR' ? 'No se puede conectar al servidor' : 'Error desconocido'}
        </Text>
        <Text className="text-gray-600 text-center">
          Verifica que el backend esté ejecutándose en http://192.168.100.16:3000
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1">
      <View className="p-4 bg-white border-b border-gray-200">
        <Text className="text-lg font-semibold text-gray-900">
          Consultores ({data?.total || 0})
        </Text>
      </View>
      
      <FlatList
        data={allConsultants}
        renderItem={renderConsultant}
        keyExtractor={(item) => item.id}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        contentContainerStyle={{ paddingTop: 16, paddingBottom: 16 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
