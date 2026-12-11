const express = require('express');
const { sequelize, Course, Teacher, Student, Enrollment } = require('./db');

const app = express();
app.use(express.json());

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

const validId = (value) => Number.isInteger(Number(value)) && Number(value) > 0;

app.get('/courses', asyncHandler(async (req, res) => {
  const courses = await Course.findAll({
    include: [{ model: Teacher, as: 'teacher' }],
    order: [['id', 'ASC']]
  });
  res.status(200).json(courses);
}));

app.get('/courses/:id', asyncHandler(async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ error: 'ID қате.' });
  const course = await Course.findByPk(req.params.id, {
    include: [{ model: Teacher, as: 'teacher' }]
  });
  if (!course) return res.status(404).json({ error: 'Курс табылмады.' });
  res.status(200).json(course);
}));

app.post('/courses', asyncHandler(async (req, res) => {
  const { title, description = null, hours, teacherId } = req.body;
  if (!title || !Number.isInteger(hours) || hours <= 0 || !validId(teacherId)) {
    return res.status(400).json({ error: 'title, оң hours және дұрыс teacherId қажет.' });
  }
  const teacher = await Teacher.findByPk(teacherId);
  if (!teacher) return res.status(404).json({ error: 'Оқытушы табылмады.' });
  const course = await Course.create({ title, description, hours, teacherId });
  res.status(201).json(course);
}));

app.put('/courses/:id', asyncHandler(async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ error: 'ID қате.' });
  const course = await Course.findByPk(req.params.id);
  if (!course) return res.status(404).json({ error: 'Курс табылмады.' });

  const { title, description, hours, teacherId } = req.body;
  if (hours !== undefined && (!Number.isInteger(hours) || hours <= 0)) {
    return res.status(400).json({ error: 'hours 0-ден үлкен бүтін сан болуы керек.' });
  }
  if (teacherId !== undefined) {
    if (!validId(teacherId)) return res.status(400).json({ error: 'teacherId қате.' });
    const teacher = await Teacher.findByPk(teacherId);
    if (!teacher) return res.status(404).json({ error: 'Оқытушы табылмады.' });
  }
  await course.update({ title, description, hours, teacherId });
  res.status(200).json(course);
}));

app.delete('/courses/:id', asyncHandler(async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ error: 'ID қате.' });
  const course = await Course.findByPk(req.params.id);
  if (!course) return res.status(404).json({ error: 'Курс табылмады.' });
  await course.destroy();
  res.status(200).json({ message: 'Курс жойылды.' });
}));

app.post('/enrollments', asyncHandler(async (req, res) => {
  const { studentId, courseId, grade = null } = req.body;
  if (!validId(studentId) || !validId(courseId) ||
      (grade !== null && (!Number.isInteger(grade) || grade < 0 || grade > 100))) {
    return res.status(400).json({ error: 'studentId, courseId және 0–100 аралығындағы grade қажет.' });
  }
  const student = await Student.findByPk(studentId);
  const course = await Course.findByPk(courseId);
  if (!student || !course) return res.status(404).json({ error: 'Студент немесе курс табылмады.' });

  const existing = await Enrollment.findOne({ where: { studentId, courseId } });
  if (existing) return res.status(409).json({ error: 'Студент бұл курсқа тіркелген.' });

  const enrollment = await Enrollment.create({ studentId, courseId, grade });
  res.status(201).json(enrollment);
}));

app.get('/students/:id/courses', asyncHandler(async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ error: 'ID қате.' });
  const student = await Student.findByPk(req.params.id, {
    include: [{
      model: Course,
      as: 'courses',
      through: { attributes: ['enrollmentDate', 'grade'] },
      include: [{ model: Teacher, as: 'teacher' }]
    }]
  });
  if (!student) return res.status(404).json({ error: 'Студент табылмады.' });
  res.status(200).json(student);
}));

app.use((err, req, res, next) => {
  console.error(err);
  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({ error: 'Мұндай бірегей жазба бұрыннан бар.' });
  }
  if (err.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(400).json({ error: 'Сыртқы кілт қатесі.' });
  }
  if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({ error: err.message });
  }
  res.status(500).json({ error: 'Сервер қатесі.' });
});

const PORT = process.env.PORT || 3000;
sequelize.authenticate()
  .then(() => {
    app.listen(PORT, () => console.log(`API іске қосылды: http://localhost:${PORT}/courses`));
  })
  .catch(err => {
    console.error('Дерекқорға қосылу мүмкін болмады:', err.message);
    process.exit(1);
  });
