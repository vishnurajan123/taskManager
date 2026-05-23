import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, ActivityIndicator } from 'react-native';
import { CustomHeader, CustomInput, RadioButton, CustomDropDown } from '@components';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import DateTimePicker from '@react-native-community/datetimepicker';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Formik } from 'formik';
import { CreateTaskSchema, useCreateTask } from '@hooks';

export function CreateTaskScreen() {
  const {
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
  } = useCreateTask();
  const [projectDropdownOpen, setProjectDropdownOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);

  const handleProjectOpen = (open: boolean) => {
    setProjectDropdownOpen(open);
    if (open) setCategoryDropdownOpen(false);
  };

  const handleCategoryOpen = (open: boolean) => {
    setCategoryDropdownOpen(open);
    if (open) setProjectDropdownOpen(false);
  };

  return (
    <View style={styles.container}>
      <CustomHeader title={isEdit ? 'Edit Task' : 'Create Task'} />

      <KeyboardAwareScrollView contentContainerStyle={styles.content}>
        <Formik
          initialValues={initialValues}
          validationSchema={CreateTaskSchema}
          onSubmit={handleSave}
          enableReinitialize
        >
          {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
            <>
              <CustomInput
                label="Task Name"
                placeholder="Enter task name"
                value={values.taskName}
                onChangeText={handleChange('taskName')}
                onBlur={handleBlur('taskName')}
                error={errors.taskName}
                touched={touched.taskName}
              />

              <CustomInput
                label="Description"
                placeholder="Enter task description"
                value={values.description}
                onChangeText={handleChange('description')}
                onBlur={handleBlur('description')}
                error={errors.description}
                touched={touched.description}
                multiline={true}
                numberOfLines={4}
              />

              <CustomDropDown
                label="Project"
                value={project}
                items={projectOptions}
                setValue={setProject}
                placeholder="Select a project"
                zIndex={3000}

                open={projectDropdownOpen}
                setOpen={handleProjectOpen}
              />

              <CustomDropDown
                label="Category"
                value={category}
                items={categoryOptions}
                setValue={setCategory}
                placeholder="Select a category"
                zIndex={2000}

                open={categoryDropdownOpen}
                setOpen={handleCategoryOpen}
              />

              <RadioButton
                label="Mode"
                options={modeOptions}
                selectedValue={mode}
                onValueChange={setMode}
              />

              {/* Status Field (only interactive in Edit Mode) */}
              <View style={styles.dropdownContainer}>
                <Text style={styles.label}>Status</Text>
                <TouchableOpacity
                  style={[styles.dropdownButton, !isEdit && styles.dropdownButtonDisabled]}
                  onPress={() => isEdit && setShowStatusModal(true)}
                  activeOpacity={isEdit ? 0.7 : 1}
                >
                  <Text style={[styles.dropdownText, !isEdit && styles.dropdownTextDisabled]}>
                    {status === 'pending' ? 'Pending' : 'Completed'}
                  </Text>
                  {isEdit && <Icon name="chevron-down" size={14} color="#666" />}
                </TouchableOpacity>
              </View>

              <View style={styles.datePickerContainer}>
                <Text style={styles.label}>Due Date</Text>
                <TouchableOpacity style={styles.dateButton} onPress={() => setShowDatePicker(true)}>
                  <Text style={styles.dateText}>{date.toLocaleDateString()}</Text>
                </TouchableOpacity>
              </View>

              {showDatePicker && (
                <DateTimePicker
                  value={date}
                  mode="date"
                  display="default"
                  onChange={onChangeDate}
                />
              )}

              {/* Location Section */}
              <View style={styles.locationContainer}>
                <Text style={styles.label}>Location</Text>
                {location ? (
                  <View style={styles.locationCard}>
                    <Icon name="map-marker" size={18} color="#4a00b0" style={styles.locationIcon} />
                    <View style={styles.locationTextContainer}>
                      <Text style={styles.locationText}>Lat: {location.latitude.toFixed(5)}</Text>
                      <Text style={styles.locationText}>Lng: {location.longitude.toFixed(5)}</Text>
                    </View>
                    <TouchableOpacity onPress={clearLocation}>
                      <Icon name="times-circle" size={20} color="#f44336" />
                    </TouchableOpacity>
                  </View>
                ) : (
                  <TouchableOpacity
                    style={styles.locationButton}
                    onPress={fetchLocation}
                    disabled={isFetchingLocation}
                  >
                    {isFetchingLocation ? (
                      <ActivityIndicator size="small" color="#4a00b0" />
                    ) : (
                      <Icon name="map-marker" size={16} color="#4a00b0" />
                    )}
                    <Text style={styles.locationButtonText}>
                      {isFetchingLocation ? 'Fetching location...' : 'Attach Current Location'}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>

              <TouchableOpacity style={styles.saveButton} onPress={() => handleSubmit()}>
                <Text style={styles.saveButtonText}>{isEdit ? 'Update Task' : 'Save Task'}</Text>
              </TouchableOpacity>

              {isEdit && (
                <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
                  <Icon name="trash" size={16} color="#fff" />
                  <Text style={styles.deleteButtonText}>Delete Task</Text>
                </TouchableOpacity>
              )}
            </>
          )}
        </Formik>
      </KeyboardAwareScrollView>

      {/* Status Modal Dropdown */}
      <Modal visible={showStatusModal} transparent animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowStatusModal(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Status</Text>

            <TouchableOpacity style={styles.filterOption} onPress={() => selectStatus('pending')}>
              <Text style={[styles.filterText, status === 'pending' && styles.filterTextActive]}>Pending</Text>
              {status === 'pending' && <Icon name="check" size={16} color="#4a00b0" />}
            </TouchableOpacity>

            <TouchableOpacity style={styles.filterOption} onPress={() => selectStatus('completed')}>
              <Text style={[styles.filterText, status === 'completed' && styles.filterTextActive]}>Completed</Text>
              {status === 'completed' && <Icon name="check" size={16} color="#4a00b0" />}
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  deleteButton: {
    flexDirection: 'row',
    backgroundColor: '#f44336',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 12,
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  dropdownContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#673ab7',
    marginBottom: 8,
    fontWeight: '600',
  },
  dropdownButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    backgroundColor: '#FAFAFA',
    paddingHorizontal: 12,
    paddingVertical: 14,
  },
  dropdownButtonDisabled: {
    backgroundColor: '#eee',
    borderColor: '#ddd',
  },
  dropdownText: {
    fontSize: 16,
    color: '#333',
  },
  dropdownTextDisabled: {
    color: '#999',
  },
  datePickerContainer: {
    marginBottom: 24,
  },
  dateButton: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    backgroundColor: '#FAFAFA',
    paddingHorizontal: 12,
    paddingVertical: 14,
  },
  dateText: {
    fontSize: 16,
    color: '#333',
  },
  locationContainer: {
    marginBottom: 20,
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#4a00b0',
    borderRadius: 8,
    borderStyle: 'dashed',
    padding: 14,
    gap: 10,
  },
  locationButtonText: {
    fontSize: 15,
    color: '#4a00b0',
    fontWeight: '500',
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0ebff',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#c9b8ff',
  },
  locationIcon: {
    marginRight: 10,
  },
  locationTextContainer: {
    flex: 1,
  },
  locationText: {
    fontSize: 13,
    color: '#333',
    fontFamily: 'monospace',
  },
  saveButton: {
    backgroundColor: '#4a00b0',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    width: '80%',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  filterOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  filterText: {
    fontSize: 16,
    color: '#333',
  },
  filterTextActive: {
    color: '#4a00b0',
    fontWeight: '600',
  },
});
