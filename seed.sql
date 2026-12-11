INSERT INTO teachers (full_name, email) VALUES
('Айдос Нұрланов', 'aidos@example.com'),
('Мадина Серік', 'madina@example.com'),
('Ержан Қасымов', 'erzhan@example.com'),
('Алия Мұрат', 'aliya@example.com');

INSERT INTO students (full_name, email, student_group) VALUES
('Әлихан Бек', 'alikhan@example.com', 'IT-21'),
('Аружан Сапар', 'aruzhan@example.com', 'IT-21'),
('Данияр Омар', 'daniyar@example.com', 'IT-22'),
('Меруерт Асқар', 'meruert@example.com', 'IT-22'),
('Нұрсұлтан Ермек', 'nursultan@example.com', 'IT-23');

INSERT INTO courses (title, description, hours, teacher_id) VALUES
('PostgreSQL негіздері', 'Реляциялық дерекқор және SQL', 40, 1),
('Node.js бағдарламалау', 'Серверлік JavaScript', 36, 2),
('Web API', 'REST API құру негіздері', 24, 2),
('Дерекқор жобалау', 'ER-модель және қалыпты формалар', 32, 3),
('Бағдарламалау кіріспе', 'Негізгі алгоритмдер', 18, 4);

INSERT INTO enrollments (student_id, course_id, enrollment_date, grade) VALUES
(1, 1, '2026-09-01', 88),
(2, 1, '2026-09-02', 76),
(3, 1, '2026-09-02', 69),
(1, 2, '2026-09-03', 91),
(2, 2, '2026-09-03', 84),
(4, 3, '2026-09-04', 95),
(5, 4, '2026-09-05', 72),
(3, 4, '2026-09-05', NULL);
