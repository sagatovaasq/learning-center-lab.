const { sequelize, Teacher, Student, Course, Enrollment } = require('./db');

async function main() {
  try {
    await sequelize.authenticate();
    console.log('Дерекқорға қосылу сәтті орындалды.');

    const courses = await Course.findAll({
      include: [{ model: Teacher, as: 'teacher' }],
      order: [['id', 'ASC']]
    });
    console.log('\nКурстар және оқытушылар:');
    console.dir(courses.map(c => c.toJSON()), { depth: 4 });

    const firstCourse = await Course.findByPk(1, {
      include: [{
        model: Student,
        as: 'students',
        through: { attributes: ['grade', 'enrollmentDate'] }
      }]
    });
    console.log('\nБірінші курстың студенттері мен бағалары:');
    console.dir(firstCourse ? firstCourse.toJSON() : 'Курс табылмады', { depth: 5 });

    // CRUD мысалдары: бар болса, қайталанатын email қатесін болдырмау үшін жаңа email қолданыңыз.
    const [newStudent] = await Student.findOrCreate({
      where: { email: 'new.student@example.com' },
      defaults: {
        fullName: 'Жаңа Студент',
        studentGroup: 'IT-24'
      }
    });
    console.log('\nСтудент қосылды/бұрыннан бар:', newStudent.toJSON());

    const enrollment = await Enrollment.findOne({
      where: { studentId: 1, courseId: 1 }
    });
    if (enrollment) {
      await enrollment.update({ grade: 89 });
      console.log('Баға өзгертілді.');
    }

    // Жазбаны жою мысалы: тек арнайы тест жазбасын жояды.
    const testEnrollment = await Enrollment.findOne({
      where: { studentId: newStudent.id, courseId: 5 }
    });
    if (testEnrollment) {
      await testEnrollment.destroy();
      console.log('Тест жазбасы жойылды.');
    }
  } catch (error) {
    console.error('Қате:', error.message);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

main();
