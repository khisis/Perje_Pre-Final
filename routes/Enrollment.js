const express = require('express');
const router = express.Router();

// Mock database (replace with real DB logic)
let enrollments = [];
let nextEnrollmentId = 1;

// CREATE a new enrollment
router.post('/enrollments', (req, res) => {
  const { student_id, course_id, enrollment_date, status } = req.body;
  const enrollment = {
    enrollment_id: nextEnrollmentId++,
    student_id,
    course_id,
    enrollment_date,
    status
  };
  enrollments.push(enrollment);
  res.status(201).json(enrollment);
});

// READ all enrollments
router.get('/enrollments', (req, res) => {
  res.json(enrollments);
});

// READ a single enrollment by id
router.get('/enrollments/:id', (req, res) => {
  const enrollment = enrollments.find(e => e.enrollment_id === parseInt(req.params.id));
  if (!enrollment) return res.status(404).send('Enrollment not found');
  res.json(enrollment);
});

// UPDATE an enrollment by id
router.put('/enrollments/:id', (req, res) => {
  const enrollment = enrollments.find(e => e.enrollment_id === parseInt(req.params.id));
  if (!enrollment) return res.status(404).send('Enrollment not found');

  const { student_id, course_id, enrollment_date, status } = req.body;
  enrollment.student_id = student_id !== undefined ? student_id : enrollment.student_id;
  enrollment.course_id = course_id !== undefined ? course_id : enrollment.course_id;
  enrollment.enrollment_date = enrollment_date !== undefined ? enrollment_date : enrollment.enrollment_date;
  enrollment.status = status !== undefined ? status : enrollment.status;

  res.json(enrollment);
});

// DELETE an enrollment by id
router.delete('/enrollments/:id', (req, res) => {
  const index = enrollments.findIndex(e => e.enrollment_id === parseInt(req.params.id));
  if (index === -1) return res.status(404).send('Enrollment not found');
  enrollments.splice(index, 1);
  res.status(204).send();
});

module.exports = router;
