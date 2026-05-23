import React, { forwardRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ViewShot from 'react-native-view-shot';

interface DashboardShareCardProps {
  total: number;
  completed: number;
  pending: number;
  overdue: number;
  completionRatio: number;
  userName?: string;
}

export const DashboardShareCard = forwardRef<any, DashboardShareCardProps>(
  ({ total, completed, pending, overdue, completionRatio, userName = 'User' }, ref) => {
    const percentage = Math.round(completionRatio * 100) || 0;
    const date = new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    return (
      // Positioned off-screen so it never appears in the visible layout
      <View style={styles.offScreen}>
        <ViewShot ref={ref} options={{ format: 'png', quality: 1.0 }}>
          <View style={styles.card}>
            {/* Header */}
            <View style={styles.header}>
              <View style={styles.headerLeft}>
                <Text style={styles.appName}>📋 TaskManager</Text>
                <Text style={styles.dateText}>{date}</Text>
              </View>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarText}>{userName.charAt(0).toUpperCase()}</Text>
              </View>
            </View>

            {/* Greeting */}
            <Text style={styles.greeting}>Hey {userName}! Here's your task summary 👋</Text>

            {/* Stats Grid */}
            <View style={styles.grid}>
              <StatCard label="Total Tasks" value={total} color="#4a00b0" icon="📌" />
              <StatCard label="Completed" value={completed} color="#2e7d32" icon="✅" />
              <StatCard label="Pending" value={pending} color="#e65100" icon="⏳" />
              <StatCard label="Overdue" value={overdue} color="#c62828" icon="🚨" />
            </View>

            {/* Progress Section */}
            <View style={styles.progressSection}>
              <View style={styles.progressHeader}>
                <Text style={styles.progressLabel}>Overall Progress</Text>
                <Text style={styles.progressValue}>{percentage}%</Text>
              </View>
              <View style={styles.track}>
                <View style={[styles.fill, { width: `${percentage}%` }]} />
              </View>
              <Text style={styles.progressCaption}>
                {completed} of {total} tasks completed
              </Text>
            </View>

            {/* Footer */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>Shared via TaskManager App</Text>
            </View>
          </View>
        </ViewShot>
      </View>
    );
  },
);

interface StatCardProps {
  label: string;
  value: number;
  color: string;
  icon: string;
}

function StatCard({ label, value, color, icon }: StatCardProps) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  // Renders off-screen — completely invisible to the user
  offScreen: {
    position: 'absolute',
    top: -9999,
    left: -9999,
    opacity: 0,
  },
  card: {
    width: 360,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerLeft: {
    flex: 1,
  },
  appName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#4a00b0',
    letterSpacing: 0.5,
  },
  dateText: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#4a00b0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  greeting: {
    fontSize: 14,
    color: '#555',
    marginBottom: 20,
    lineHeight: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
    gap: 10,
  },
  statCard: {
    backgroundColor: '#f8f5ff',
    borderRadius: 14,
    padding: 14,
    width: '47%',
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 22,
    marginBottom: 6,
  },
  statValue: {
    fontSize: 30,
    fontWeight: '800',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
    textAlign: 'center',
  },
  progressSection: {
    backgroundColor: '#f8f5ff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  progressLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  progressValue: {
    fontSize: 14,
    fontWeight: '800',
    color: '#4a00b0',
  },
  track: {
    height: 12,
    backgroundColor: '#e0d7f7',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 8,
  },
  fill: {
    height: '100%',
    backgroundColor: '#4a00b0',
    borderRadius: 6,
  },
  progressCaption: {
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#f0eaff',
    paddingTop: 14,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#bbb',
    letterSpacing: 0.3,
  },
});
