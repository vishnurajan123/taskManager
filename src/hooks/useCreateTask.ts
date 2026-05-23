import { useState, useEffect } from 'react';
import { Alert, Platform, PermissionsAndroid } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Geolocation from '@react-native-community/geolocation';
import * as Yup from 'yup';
import { ProjectService, CategoryService, TaskService } from '../services';

export const CreateTaskSchema = Yup.object().shape({
  taskName: Yup.string().required('Required'),
  description: Yup.string(),
});

export function useCreateTask() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const isEdit: boolean = route.params?.isEdit || false;
  const taskToEdit = route.params?.task || null;

  const [taskName, setTaskName] = useState('');
  const [description, setDescription] = useState('');
  const [mode, setMode] = useState('work');
  const [date, setDate] = useState(new Date());
  const [status, setStatus] = useState('pending');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [placeName, setPlaceName] = useState<string | null>(null);
  const [isFetchingLocation, setIsFetchingLocation] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const getPlace = async () => {
      if (location && typeof location.latitude === 'number' && typeof location.longitude === 'number') {
        try {
          const data = await TaskService.getLocationName(location.latitude, location.longitude);
          if (isMounted) {
            if (data && data.display_name) {
              setPlaceName(data.display_name);
            } else {
              setPlaceName(`${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`);
            }
          }
        } catch {
          if (isMounted) {
            setPlaceName(`${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`);
          }
        }
      } else {
        if (isMounted) {
          setPlaceName(null);
        }
      }
    };
    getPlace();
    return () => {
      isMounted = false;
    };
  }, [location]);

  // New Dropdown states
  const [project, setProject] = useState<string | null>(null);
  const [category, setCategory] = useState<string | null>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);

  const modeOptions = [
    { label: 'Work', value: 'work' },
    { label: 'Personal', value: 'personal' },
  ];

  // Fetch projects and categories on mount
  useEffect(() => {
    const fetchDropdownData = async () => {
      try {
        const [projectsRes, categoriesRes] = await Promise.all([
          ProjectService.getAllProjects(),
          CategoryService.getAllCategories(),
        ]);

        if (projectsRes && projectsRes.success && projectsRes.data && Array.isArray(projectsRes.data.projects)) {
          setProjects(projectsRes.data.projects);
        } else if (Array.isArray(projectsRes)) {
          setProjects(projectsRes);
        }

        if (categoriesRes && categoriesRes.success && categoriesRes.data && Array.isArray(categoriesRes.data.categories)) {
          setCategories(categoriesRes.data.categories);
        } else if (Array.isArray(categoriesRes)) {
          setCategories(categoriesRes);
        }
      } catch (error) {
        console.error('Failed to fetch dropdown data:', error);
      }
    };
    fetchDropdownData();
  }, []);

  useEffect(() => {
    if (isEdit && taskToEdit) {
      setTaskName(taskToEdit.name || taskToEdit.title || '');
      setDescription(taskToEdit.description || '');
      setMode(taskToEdit.mode || 'work');
      setStatus(taskToEdit.status || 'pending');

      const projId = taskToEdit.project && typeof taskToEdit.project === 'object'
        ? (taskToEdit.project._id || taskToEdit.project.id)
        : (taskToEdit.project || taskToEdit.projectId || null);
      setProject(projId);

      const catId = taskToEdit.category && typeof taskToEdit.category === 'object'
        ? (taskToEdit.category._id || taskToEdit.category.id)
        : (taskToEdit.category || taskToEdit.categoryId || null);
      setCategory(catId);

      const dateVal = taskToEdit.dueDate || taskToEdit.due_date;
      if (dateVal) {
        setDate(new Date(dateVal));
      }

      if (taskToEdit.location) {
        setLocation(taskToEdit.location);
      } else if (typeof taskToEdit.latitude === 'number' && typeof taskToEdit.longitude === 'number') {
        setLocation({
          latitude: taskToEdit.latitude,
          longitude: taskToEdit.longitude,
        });
      }
    }
  }, [isEdit, taskToEdit]);

  const onChangeDate = (_event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || date;
    setShowDatePicker(Platform.OS === 'ios');
    setDate(currentDate);
  };

  const requestLocationPermission = async (): Promise<boolean> => {
    if (Platform.OS === 'ios') {
      return true;
    }
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Permission',
          message: 'Task Manager needs access to your location to attach it to this task.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
         },
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch {
      return false;
    }
  };

  const fetchLocation = async () => {
    const hasPermission = await requestLocationPermission();
    if (!hasPermission) {
      Alert.alert('Permission Denied', 'Location permission was denied. Cannot attach location.');
      return;
    }
    setIsFetchingLocation(true);
    Geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setIsFetchingLocation(false);
      },
      (error) => {
        Alert.alert('Error', `Failed to get location: ${error.message}`);
        setIsFetchingLocation(false);
      },
    );
  };

  const clearLocation = () => setLocation(null);

  const initialValues = {
    taskName,
    description,
  };

  const handleSave = async (values: typeof initialValues) => {
    try {
      const payload = {
        title: values.taskName.trim(),
        description: values.description?.trim() || '',
        status: status,
        due_date: date.toISOString().split('T')[0],
        latitude: location?.latitude || undefined,
        longitude: location?.longitude || undefined,
        category: category || null,
        project: project || null,
      };

      if (isEdit && taskToEdit) {
        const id = taskToEdit.id || taskToEdit._id;
        await TaskService.updateTask(id, payload);
        Alert.alert('Success', 'Task updated successfully!');
      } else {
        await TaskService.createTask(payload);
        Alert.alert('Success', 'Task created successfully!');
      }
      navigation.goBack();
    } catch (error: any) {
      console.error('Failed to save task:', error);
      const errorMsg = error?.response?.data?.message || error?.message || 'Failed to save task';
      Alert.alert('Error', errorMsg);
    }
  };

  const handleDelete = () => {
    if (!taskToEdit) return;
    const id = taskToEdit.id || taskToEdit._id;
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await TaskService.deleteTask(id);
              Alert.alert('Success', 'Task deleted successfully');
              navigation.goBack();
            } catch (error: any) {
              console.log('Error deleting task:', error);
              const errorMsg = error?.response?.data?.message || error?.message || 'Failed to delete task';
              Alert.alert('Error', errorMsg);
            }
          },
        },
      ]
    );
  };

  const selectStatus = (value: string) => {
    setStatus(value);
    setShowStatusModal(false);
  };

  const projectOptions = projects.map((p: any) => ({
    label: p.name,
    value: p._id || p.id,
  }));

  const categoryOptions = categories.map((c: any) => ({
    label: c.name,
    value: c._id || c.id,
  }));

  return {
    isEdit,
    initialValues,
    mode,
    setMode,
    date,
    status,
    showDatePicker,
    setShowDatePicker,
    showStatusModal,
    setShowStatusModal,
    location,
    placeName,
    isFetchingLocation,
    modeOptions,
    onChangeDate,
    fetchLocation,
    clearLocation,
    handleSave,
    handleDelete,
    selectStatus,
    project,
    setProject,
    category,
    setCategory,
    projectOptions,
    categoryOptions,
  };
}
