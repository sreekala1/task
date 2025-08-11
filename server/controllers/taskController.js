const Task = require('../models/Task');

exports.getTasks = async (req, res) => {
  const Tasks = await Task.find();
  res.json(Tasks);
};

exports.addTask = async (req, res) => {
  const newTask = await Task.create(req.body);
  res.status(201).json(newTask);
};

exports.updateTask = async (req, res) => {
  const Task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(Task);
};

exports.deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: 'Task deleted' });
};