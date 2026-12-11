require('dotenv').config();
const { Sequelize, DataTypes } = require('sequelize');

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL табылмады. .env файлын тексеріңіз.');
}

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: false,
  dialectOptions: { ssl: { require: true, rejectUnauthorized: false } }
});

const opts = (tableName) => ({
  tableName,
  underscored: true,
  timestamps: false
});

const Teacher = sequelize.define('Teacher', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  fullName: { type: DataTypes.STRING(150), allowNull: false },
  email: { type: DataTypes.STRING(255), allowNull: false, unique: true }
}, opts('teachers'));

const Student = sequelize.define('Student', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  fullName: { type: DataTypes.STRING(150), allowNull: false },
  email: { type: DataTypes.STRING(255), allowNull: false, unique: true },
  studentGroup: { type: DataTypes.STRING(50), allowNull: false }
}, opts('students'));

const Course = sequelize.define('Course', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING(150), allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: true },
  hours: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1 } },
  teacherId: { type: DataTypes.INTEGER, allowNull: false, field: 'teacher_id' }
}, opts('courses'));

const Enrollment = sequelize.define('Enrollment', {
  studentId: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    field: 'student_id',
    references: { model: 'students', key: 'id' }
  },
  courseId: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    field: 'course_id',
    references: { model: 'courses', key: 'id' }
  },
  enrollmentDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    field: 'enrollment_date',
    defaultValue: DataTypes.NOW
  },
  grade: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: { min: 0, max: 100 }
  }
}, opts('enrollments'));

Teacher.hasMany(Course, { foreignKey: 'teacherId', as: 'courses' });
Course.belongsTo(Teacher, { foreignKey: 'teacherId', as: 'teacher' });

Student.belongsToMany(Course, {
  through: Enrollment,
  foreignKey: 'studentId',
  otherKey: 'courseId',
  as: 'courses'
});
Course.belongsToMany(Student, {
  through: Enrollment,
  foreignKey: 'courseId',
  otherKey: 'studentId',
  as: 'students'
});

Enrollment.belongsTo(Student, { foreignKey: 'studentId', as: 'student' });
Enrollment.belongsTo(Course, { foreignKey: 'courseId', as: 'course' });

module.exports = { sequelize, Teacher, Student, Course, Enrollment };
