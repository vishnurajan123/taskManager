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
  };
  onPress?: () => void;
}

export function TaskItem({ task, onPress }: TaskItemProps) {
  const isCompleted = task.status === 'completed';
  const [placeName, setPlaceName] = useState<string | null>(null);
  const [isLoadingLocation, setIsLoadingLocation] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;
    if (task.location && typeof task.location.latitude === 'number' && typeof task.location.longitude === 'number') {
      const { latitude, longitude } = task.location;
      setIsLoadingLocation(true);
      TaskService.getLocationName(latitude, longitude)
        .then((data) => {
          if (isMounted) {
            if (data && data.display_name) {
              setPlaceName(data.display_name);
            } else {
              setPlaceName(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
            }
          }
        })
        .catch((error) => {
          console.error('Failed to get location name:', error);
          if (isMounted) {
            setPlaceName(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
          }
        })
        .finally(() => {
          if (isMounted) {
            setIsLoadingLocation(false);
          }
        });
    } else {
      setPlaceName(null);
    }
    return () => {
      isMounted = false;
    };
  }, [task.location]);

  console.log("place", placeName);


  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.header}>
        <Text style={[styles.title, isCompleted && styles.completedText]}>
          {task.name}
        </Text>
        <View style={[styles.badge, isCompleted ? styles.badgeCompleted : styles.badgePending]}>
          <Text style={styles.badgeText}>{task.status}</Text>
        </View>
      </View>

      <View style={styles.detailsContainer}>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Mode:</Text>
          <Text style={styles.value}>{task.mode.toUpperCase()}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Due:</Text>
          <Text style={styles.value}>{task.dueDate} at {task.dueTime}</Text>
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
    marginLeft: 8,
  },
  badgeCompleted: {
    backgroundColor: '#e8f5e9',
  },
  badgePending: {
    backgroundColor: '#fff3e0',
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
