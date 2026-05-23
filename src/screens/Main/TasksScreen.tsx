import React from 'react';
import { View, StyleSheet, FlatList, TextInput, TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import { CustomHeader, TaskItem, NewTaskButton, FilterModal } from '@components';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useTasks } from '@hooks';
import { useFocusEffect } from '@react-navigation/native';

export function TasksScreen() {
  const {
    searchQuery,
    setSearchQuery,
    isFilterModalVisible,
    setFilterModalVisible,
    filterStatus,
    filterCategory,
    filterProject,
    filteredTasks,
    projects,
    categories,
    projectCount,
    categoryCount,
    isLoading,
    fetchTasks,
    applyFilters,
    clearFilters,
    goToCreateTask,
    goToEditTask,
  } = useTasks();

  useFocusEffect(
    React.useCallback(() => {
      fetchTasks();
    }, [fetchTasks])
  );

  return (
    <View style={styles.container}>
      <CustomHeader title="Tasks" />

      <View style={styles.content}>
        {/* Search and Filter Row */}
        <View style={styles.searchRow}>
          <View style={styles.searchContainer}>
            <Icon name="search" size={16} color="#999" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search tasks..."
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity style={styles.filterButton} onPress={() => setFilterModalVisible(true)}>
            <Icon
              name="filter"
              size={20}
              color={filterStatus || filterCategory || filterProject ? '#4a00b0' : '#666'}
            />
          </TouchableOpacity>
        </View>

        {/* Projects & Categories nav buttons */}
        <View style={styles.navButtonsRow}>
          <TouchableOpacity
            style={styles.navButton}
            activeOpacity={0.8}
            onPress={() => {
              /* navigate to Projects */
            }}
          >
            <View style={styles.navButtonLeft}>
              <View style={styles.navButtonIconWrap}>
                <Icon name="folder" size={16} color="#4a00b0" />
              </View>
              <Text style={styles.navButtonLabel}>Projects</Text>
            </View>
            <View style={styles.navButtonRight}>
              <View style={styles.navButtonBadge}>
                <Text style={styles.navButtonBadgeText}>{projectCount}</Text>
              </View>
              <Icon name="chevron-right" size={12} color="#999" />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navButton}
            activeOpacity={0.8}
            onPress={() => {
              /* navigate to Categories */
            }}
          >
            <View style={styles.navButtonLeft}>
              <View style={styles.navButtonIconWrap}>
                <Icon name="tag" size={16} color="#4a00b0" />
              </View>
              <Text style={styles.navButtonLabel}>Categories</Text>
            </View>
            <View style={styles.navButtonRight}>
              <View style={styles.navButtonBadge}>
                <Text style={styles.navButtonBadgeText}>{categoryCount}</Text>
              </View>
              <Icon name="chevron-right" size={12} color="#999" />
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.headerRow}>
          <NewTaskButton onPress={goToCreateTask} />
        </View>

        <FlatList
          data={filteredTasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TaskItem task={item} onPress={() => goToEditTask(item)} />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          onRefresh={fetchTasks}
          refreshing={isLoading}
          ListEmptyComponent={
            isLoading ? (
              <View style={styles.emptyContainer}>
                <ActivityIndicator size="large" color="#4a00b0" />
              </View>
            ) : (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No tasks found.</Text>
              </View>
            )
          }
        />
      </View>

      {/* Filter Modal */}
      <FilterModal
        visible={isFilterModalVisible}
        onClose={() => setFilterModalVisible(false)}
        selectedStatus={filterStatus}
        selectedCategory={filterCategory}
        selectedProject={filterProject}
        onApplyFilters={applyFilters}
        onClearFilters={clearFilters}
        categories={categories}
        projects={projects}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
  },
  searchRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 16,
    alignItems: 'center',
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 40,
    fontSize: 16,
    color: '#333',
  },
  filterButton: {
    width: 40,
    height: 40,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    marginLeft: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  listContent: {
    paddingBottom: 20,
  },
  emptyContainer: {
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
  // Nav buttons
  navButtonsRow: {
    paddingHorizontal: 20,
    marginTop: 12,
    gap: 10,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderWidth: 1,
    borderColor: '#ede8ff',
    shadowColor: '#4a00b0',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 2,
  },
  navButtonLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  navButtonIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: '#f0e8ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  navButtonLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a1a2e',
  },
  navButtonRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  navButtonBadge: {
    backgroundColor: '#f0e8ff',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  navButtonBadgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#4a00b0',
  },
});
