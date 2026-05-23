const MOCK_NOTIFICATIONS = [
  { id: '1', title: 'Task Overdue', message: 'Your task "Design App UI" is overdue.', time: '10m ago', unread: true },
  { id: '2', title: 'New Task Assigned', message: 'You have been assigned to "Grocery Shopping".', time: '1h ago', unread: false },
  { id: '3', title: 'Task Completed', message: 'You completed "Fix Login Bug". Great job!', time: '2d ago', unread: false },
];

export function useNotifications() {
  return {
    notifications: MOCK_NOTIFICATIONS,
  };
}
