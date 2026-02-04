import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { useGetProjectsQuery } from '../services/api';
import type { Project } from '../types';

export default function ProjectsList() {
  const [page, setPage] = useState(1);
  const [allProjects, setAllProjects] = useState<Project[]>([]);
  
  const { data, isLoading, isFetching } = useGetProjectsQuery({ page, limit: 10 });

  React.useEffect(() => {
    if (data?.data) {
      if (page === 1) {
        setAllProjects(data.data);
      } else {
        setAllProjects(prev => [...prev, ...data.data]);
      }
    }
  }, [data, page]);

  const loadMore = useCallback(() => {
    if (!isFetching && data && allProjects.length < data.total) {
      setPage(prev => prev + 1);
    }
  }, [isFetching, data, allProjects.length]);

  const formatDate = (dateString: string) => {
    if (!dateString) return 'No definida';
    const date = new Date(dateString);
    return isNaN(date.getTime()) ? 'Fecha inválida' : date.toLocaleDateString('es-ES');
  };

  const renderProject = ({ item }: { item: Project }) => (
    <View className="bg-white mx-4 mb-3 p-4 rounded-lg shadow-sm border border-gray-100">
      <Text className="text-lg font-semibold text-gray-900 mb-2">
        {item.name}
      </Text>
      <View className="flex-row justify-between">
        <Text className="text-gray-600">Inicio: {formatDate(item.period?.startDate)}</Text>
        <Text className="text-gray-600">Fin: {formatDate(item.period?.endDate)}</Text>
      </View>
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
        <Text className="mt-2 text-gray-600">Cargando proyectos...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1">
      <View className="p-4 bg-white border-b border-gray-200">
        <Text className="text-lg font-semibold text-gray-900">
          Proyectos ({data?.total || 0})
        </Text>
      </View>
      
      <FlatList
        data={allProjects}
        renderItem={renderProject}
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
