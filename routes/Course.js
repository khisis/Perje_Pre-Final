const express = require('express');
const router = express.Router();

// Mock database (replace with real DB logic)
let courses = [];
let nextId = 1;

// CREATE a new course
router.post('/courses', (req, res) => {
  const { title, description, units } = req.body;
  const course = { course_id: nextId++, title, description, units };
  courses.push(course);
  res.status(201).json(course);
});

// READ all courses
router.get('/courses', (req, res) => {
  res.json(courses);
});

// READ a single course by id
router.get('/courses/:id', (req, res) => {
  const course = courses.find(c => c.course_id === parseInt(req.params.id));
  if (!course) return res.status(404).send('Course not found');
  res.json(course);
});

// UPDATE a course by id
router.put('/courses/:id', (req, res) => {
  const course = courses.find(c => c.course_id === parseInt(req.params.id));
  if (!course) return res.status(404).send('Course not found');

  const { title, description, units } = req.body;
  course.title = title !== undefined ? title : course.title;
  course.description = description !== undefined ? description : course.description;
  course.units = units !== undefined ? units : course.units;

  res.json(course);
});

// DELETE a course by id
router.delete('/courses/:id', (req, res) => {
  const index = courses.findIndex(c => c.course_id === parseInt(req.params.id));
  if (index === -1) return res.status(404).send('Course not found');
  courses.splice(index, 1);
  res.status(204).send();
});

module.exports = router;
