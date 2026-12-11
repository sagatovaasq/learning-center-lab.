-- 1. Ұзақтығы 30 сағаттан асатын курстарды сағат саны бойынша реттеп, алғашқы 5 курсты көрсету.
SELECT * FROM courses
WHERE hours > 30
ORDER BY hours DESC
LIMIT 5;

-- 2. Курстарды оларды жүргізетін оқытушылармен біріктіру.
SELECT c.id, c.title, c.hours, t.full_name AS teacher_name
FROM courses c
INNER JOIN teachers t ON c.teacher_id = t.id;

-- 3. Ешбір студент жазылмаған курстарды көрсету.
SELECT c.id, c.title
FROM courses c
LEFT JOIN enrollments e ON c.id = e.course_id
WHERE e.course_id IS NULL;

-- 4. Студент, курс және баға туралы ақпаратты үш кестеден алу.
SELECT s.full_name AS student_name, c.title AS course_title, e.grade
FROM enrollments e
JOIN students s ON e.student_id = s.id
JOIN courses c ON e.course_id = c.id
ORDER BY s.full_name;

-- 5. Орташа бағасы 70-тен жоғары курстар.
SELECT c.title, ROUND(AVG(e.grade), 2) AS average_grade
FROM courses c
JOIN enrollments e ON c.id = e.course_id
WHERE e.grade IS NOT NULL
GROUP BY c.id, c.title
HAVING AVG(e.grade) > 70;

-- 6. Барлық қойылған бағалардың орташа мәнінен жоғары баға алған студенттер.
SELECT DISTINCT s.id, s.full_name, e.grade
FROM students s
JOIN enrollments e ON s.id = e.student_id
WHERE e.grade > (SELECT AVG(grade) FROM enrollments WHERE grade IS NOT NULL);

-- 7. UPDATE: белгілі бір студенттің бағасын өзгерту.
UPDATE enrollments
SET grade = 90
WHERE student_id = 1 AND course_id = 1;

-- 8. DELETE: нақты студенттің нақты курсқа жазылуын жою.
-- Мысал ретінде тексеру үшін қажет болса, student_id және course_id мәндерін ауыстырыңыз.
DELETE FROM enrollments
WHERE student_id = 5 AND course_id = 4;

-- 9. Транзакция: студентті курсқа тіркеу және баға қою.
BEGIN;
INSERT INTO enrollments (student_id, course_id, enrollment_date, grade)
VALUES (5, 2, CURRENT_DATE, NULL)
ON CONFLICT (student_id, course_id) DO NOTHING;
UPDATE enrollments
SET grade = 85
WHERE student_id = 5 AND course_id = 2;
COMMIT;

-- Бонус: индекстің орындалу жоспарын салыстыру.
EXPLAIN ANALYZE
SELECT * FROM enrollments WHERE course_id = 1;

CREATE INDEX idx_enrollments_course_id ON enrollments(course_id);

EXPLAIN ANALYZE
SELECT * FROM enrollments WHERE course_id = 1;
