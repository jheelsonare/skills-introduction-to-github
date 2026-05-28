const demoTasks = [
  { id: '1', title: 'Check passport validity', category: 'Documents', completed: false },
  { id: '2', title: 'Pack phone charger', category: 'Electronics', completed: false },
  { id: '3', title: 'Turn off gas knob', category: 'Home Safety', completed: false },
  { id: '4', title: 'Buy travel-size toiletries', category: 'Shopping', completed: true }
];

const defaultReminders = [
  { id: 'r1', title: 'Turn off gas', trigger: 'before_leaving_home' },
  { id: 'r2', title: 'Switch off geyser/lights', trigger: 'before_leaving_home' },
  { id: 'r3', title: 'Lock doors', trigger: 'before_leaving_home' },
  { id: 'r4', title: 'Water plants', trigger: '2_hours_before_departure' }
];

module.exports = {
  demoTasks,
  defaultReminders
};
