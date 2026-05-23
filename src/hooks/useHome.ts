import { useState, useCallback } from 'react';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SCREEN_ROUTES } from '@constants';
import { TaskService } from '../services';
import { mapApiTaskToFrontend } from './useTasks';

const extractTasks = (response: any) => {
  if (!response) return [];
  if (Array.isArray(response)) return response;
  if (response.success && Array.isArray(response.data)) return response.data;
  if (response.data && Array.isArray(response.data.tasks)) return response.data.tasks;
  if (Array.isArray(response.data)) return response.data;
  return [];
};

export function useHome() {
  const navigation = useNavigation<any>();
  const shareRef = { current: null };

  const [allTasks, setAllTasks] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchTasks = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await TaskService.getAllTasks({ limit: 100 });
      const parsed = extractTasks(response);
      const mapped = parsed.map(mapApiTaskToFrontend).filter(Boolean);
      setAllTasks(mapped);
    } catch (error: any) {
      console.log('Error fetching tasks for home:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const today = new Date().toISOString().split('T')[0];
  const totalTasks = allTasks.length;
  const completedTasks = allTasks.filter(t => t.status === 'completed').length;
  const pendingTasks = allTasks.filter(t => t.status === 'pending').length;
  const overdueTasks = allTasks.filter(t => t.status === 'pending' && t.dueDate && t.dueDate < today).length;
  const recentTasks = allTasks.slice(0, 5);
  const completionRatio = totalTasks ? completedTasks / totalTasks : 0;

  const goToNotifications = () => {
    navigation.navigate(SCREEN_ROUTES.NOTIFICATIONS);
  };

  const goToEditTask = (task: any) => {
    navigation.navigate(SCREEN_ROUTES.CREATE_TASK, { isEdit: true, task });
  };

  const toggleTaskCompletion = async (task: any) => {
    const taskId = task.id || task._id;
    if (!taskId) return;
    const currentCompletedStatus = task.status === 'completed';
    try {
      await TaskService.patchTaskCompleted(taskId, !currentCompletedStatus);
      fetchTasks();
    } catch (error: any) {
      console.log('Error toggling task completion:', error);
      Alert.alert('Error', error?.message || 'Failed to update task status');
    }
  };

  const handleShare = async () => {
    Alert.alert('Share', 'Dashboard sharing feature requires a share component to be set up.');
  };

  return {
    totalTasks,
    completedTasks,
    pendingTasks,
    overdueTasks,
    recentTasks,
    completionRatio,
    isLoading,
    fetchTasks,
    goToNotifications,
    goToEditTask,
    toggleTaskCompletion,
    shareRef,
    handleShare,
  };
}
