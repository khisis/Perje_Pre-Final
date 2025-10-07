const express = require('express');
const router = express.Router();

let students = [];
let nextStudentId = 1;

// CREATE a new student
router.post('/students', (req, res) => {
  const { fullname, email } = req.body;
  const student = {
    student_id: nextStudentId++,
    fullname,
    email
  };
  students.push(student);
  res.status(201).json(student);
});

// READ all students
router.get('/students', (req, res) => {
  res.json(students);
});

// READ a student by id
router.get('/students/:id', (req, res) => {
  const student = students.find(s => s.student_id === parseInt(req.params.id));
  if (!student) return res.status(404).send('Student not found');
  res.json(student);
});

// UPDATE a student by id
router.put('/students/:id', (req, res) => {
  const student = students.find(s => s.student_id === parseInt(req.params.id));
  if (!student) return res.status(404).send('Student not found');

  const { fullname, email } = req.body;
  student.fullname = fullname !== undefined ? fullname : student.fullname;
  student.email = email !== undefined ? email : student.email;

  res.json(student);
});

// DELETE a student by id
router.delete('/students/:id', (req, res) => {
  const index = students.findIndex(s => s.student_id === parseInt(req.params.id));
  if (index === -1) return res.status(404).send('Student not found');
  students.splice(index, 1);
  res.status(204).send();
});

module.exports = router;
