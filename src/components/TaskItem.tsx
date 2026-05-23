import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { TaskService } from '../services';
import Icon from 'react-native-vector-icons/FontAwesome';

interface TaskItemProps {
  task: {
    id: string;
    name: string;
    dueDate: string;
    dueTime: string;
    createdAt: string;
    status: string;
    mode: string;
    description?: string;
    location?: {
      latitude: number;
      longitude: number;
    } | null;
    rawProject?: {
      id?: string;
      _id?: string;
      name: string;
    } | null;
    rawCategory?: {
      id?: string;
      _id?: string;
      name: string;
    } | null;
  };
  onPress?: () => void;
}

export function TaskItem({ task, onPress }: TaskItemProps) {
  const isCompleted = task.status === 'completed';
  const [placeName, setPlaceName] = useState<string | null>(null);
  const [isLoadingLocation, setIsLoadingLocation] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;
    const fetchLocation = async () => {
      if (
        task.location &&
        typeof task.location.latitude === 'number' &&
        typeof task.location.longitude === 'number'
      ) {
        try {
          const { latitude, longitude } = task.location;

          setIsLoadingLocation(true);

          const data = await TaskService.getLocationName(
            latitude,
            longitude,
          );

          if (!isMounted) return;

          if (data?.display_name) {
            setPlaceName(data.display_name);
          } else {
            setPlaceName(
              `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
            );
          }
        } catch (error) {
          console.log('Location fetch error:', error);

          if (isMounted && task.location) {
            setPlaceName(
              `${task.location.latitude.toFixed(4)}, ${task.location.longitude.toFixed(4)}`,
            );
          }
        } finally {
          if (isMounted) {
            setIsLoadingLocation(false);
          }
        }
      } else {
        setPlaceName(null);
      }
    };

    fetchLocation();

    return () => {
      isMounted = false;
    };
  }, [task.location]);

  console.log("place", placeName);


  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.header}>
        <Text style={[styles.title, isCompleted && styles.completedText]} numberOfLines={1}>
          {task.name}
        </Text>
        <View style={styles.badgesRow}>
          {task.rawProject?.name && (
            <View style={[styles.badge, styles.badgeProject]}>
              <Text style={styles.badgeTextProject}>{task.rawProject.name}</Text>
            </View>
          )}
          {task.rawCategory?.name && (
            <View style={[styles.badge, styles.badgeCategory]}>
              <Text style={styles.badgeTextCategory}>{task.rawCategory.name}</Text>
            </View>
          )}
          <View style={[styles.badge, isCompleted ? styles.badgeCompleted : styles.badgePending]}>
            <Text style={styles.badgeText}>{task.status}</Text>
          </View>
        </View>
      </View>

      <View style={styles.detailsContainer}>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Due:</Text>
          <Text style={styles.value}>{new Date(task.dueDate).toLocaleDateString()}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Created:</Text>
          <Text style={styles.value}>{new Date(task.createdAt).toLocaleDateString()}</Text>
        </View>

        {task.location && (
          <View style={[styles.detailRow, styles.locationRow]}>
            <Text style={styles.label}>Location:</Text>
            <View style={styles.locationContent}>
              <Icon name="map-marker" size={14} color="#4a00b0" style={styles.locationIcon} />
              <Text style={styles.locationText} numberOfLines={2} ellipsizeMode="tail">
                {isLoadingLocation ? 'Loading location...' : placeName || 'Fetching location details...'}
              </Text>
            </View>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    borderLeftWidth: 4,
    borderLeftColor: '#4a00b0',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 6,
  },
  badgeCompleted: {
    backgroundColor: '#e8f5e9',
  },
  badgePending: {
    backgroundColor: '#fff3e0',
  },
  badgeProject: {
    backgroundColor: '#e3f2fd', // Premium light blue for Project
  },
  badgeTextProject: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0d47a1', // Dark blue
    textTransform: 'capitalize',
  },
  badgeCategory: {
    backgroundColor: '#f3e5f5', // Premium light purple for Category
  },
  badgeTextCategory: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4a148c', // Dark purple
    textTransform: 'capitalize',
  },
  badgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 0,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#555',
    textTransform: 'capitalize',
  },
  detailsContainer: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  label: {
    width: 70,
    fontSize: 13,
    color: '#777',
    fontWeight: '500',
  },
  value: {
    fontSize: 13,
    color: '#333',
    flex: 1,
  },
  locationRow: {
    marginTop: 6,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 6,
  },
  locationContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIcon: {
    marginRight: 6,
  },
  locationText: {
    fontSize: 13,
    color: '#4a00b0',
    fontWeight: '500',
    flex: 1,
  },
});
