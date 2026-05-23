import { useState, useCallback, useRef } from 'react';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Share from 'react-native-share';
import { SCREEN_ROUTES } from '@constants';
import { TaskService } from '../services';
import { mapApiTaskToFrontend } from './useTasks';
import { useUserStore } from '@store';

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
  const shareRef = useRef<any>(null);
  const { user } = useUserStore();

  const [allTasks, setAllTasks] = useState<any[]>([]);
  const [dashboardStats, setDashboardStats] = useState({ total: 0, pending: 0, completed: 0, overdue: 0 });
  const [isLoading, setIsLoading] = useState(false);

  const fetchTasks = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await TaskService.getAllTasks({ limit: 100 });
      const parsed = extractTasks(response);
      const mapped = parsed.map(mapApiTaskToFrontend).filter(Boolean);
      setAllTasks(mapped);

      if (response && response.success && response.data && response.data.dashboard) {
        setDashboardStats(response.data.dashboard);
      }
    } catch (error: any) {
      console.log('Error fetching tasks for home:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const totalTasks = dashboardStats.total;
  const completedTasks = dashboardStats.completed;
  const pendingTasks = dashboardStats.pending;
  const overdueTasks = dashboardStats.overdue;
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
    try {
      if (!shareRef.current) {
        Alert.alert('Error', 'Share card is not ready yet. Please try again.');
        return;
      }
      const uri: string = await shareRef.current.capture();
      await Share.open({
        title: 'My Task Dashboard',
        message: 'Check out my task progress! 📋',
        url: uri,
        type: 'image/png',
        failOnCancel: false,
      });
    } catch (error: any) {
      if (error?.message !== 'User did not share') {
        Alert.alert('Error', error?.message || 'Failed to share dashboard.');
      }
    }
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
    user
  };
}
