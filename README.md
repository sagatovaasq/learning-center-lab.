# Оқу орталығы — PostgreSQL, Sequelize және REST API

Бұл жоба зертханалық жұмысқа арналған. Жоба «Оқу орталығы» пәндік аймағын қамтиды.

## 1. Дерекқор құрылымы

- `teachers` — оқытушылар.
- `courses` — курстар. Әр курс бір оқытушыға тиесілі.
- `students` — студенттер.
- `enrollments` — студенттердің курстарға жазылуы және бағалары.

### ER-диаграмма

```mermaid
erDiagram
    TEACHERS ||--o{ COURSES : teaches
    STUDENTS ||--o{ ENROLLMENTS : registers
    COURSES ||--o{ ENROLLMENTS : contains

    TEACHERS {
        int id PK
        varchar full_name
        varchar email UK
    }
    COURSES {
        int id PK
        varchar title
        text description
        int hours
        int teacher_id FK
    }
    STUDENTS {
        int id PK
        varchar full_name
        varchar email UK
        varchar student_group
    }
    ENROLLMENTS {
        int student_id PK,FK
        int course_id PK,FK
        date enrollment_date
        int grade
    }
```

### 3ҚФ (үшінші қалыпты форма)

Әр кестеде бастапқы кілт жазбаны бірегей анықтайды. Әр өрісте бір ғана мән сақталады, сондықтан бірінші және екінші қалыпты формалар орындалады. Оқытушы, курс және студент туралы мәліметтер бөлек кестелерде сақталады, ал олардың байланысы сыртқы кілттер арқылы беріледі. Кілттік емес өрістер басқа кілттік емес өрістерге тәуелді емес, сондықтан схема үшінші қалыпты формаға сәйкес келеді.

## 2. Орнату

1. Neon сайтында PostgreSQL жобасын жасаңыз.
2. GitHub-та репозиторий жасап, Codespaces ашыңыз.
3. Осы жобаның файлдарын репозиторийге көшіріңіз.
4. Терминалда:

```bash
npm install
```

5. `.env.example` файлын `.env` деп көшіріп, `DATABASE_URL` мәніне Neon берген қосылу жолын қойыңыз.

```bash
cp .env.example .env
```

6. Neon SQL Editor ішінде ретімен `sql/schema.sql`, содан кейін `sql/seed.sql` файлдарын орындаңыз.
7. SQL сұраныстарын тексеру үшін `sql/queries.sql` мазмұнын SQL Editor-да орындаңыз.
8. Node.js жобасын іске қосу:

```bash
node src/test.js
node src/server.js
```

API: `http://localhost:3000/courses`

> Қауіпсіздік: `.env` файлын GitHub-қа жүктемеңіз. Онда дерекқор паролі болады.

## 3. REST API эндпоинттері

| Әдіс | URL | Сипаттамасы |
|---|---|---|
| GET | `/courses` | Барлық курстарды оқытушысымен бірге шығару |
| GET | `/courses/:id` | Бір курсты алу |
| POST | `/courses` | Жаңа курс қосу |
| PUT | `/courses/:id` | Курсты өзгерту |
| DELETE | `/courses/:id` | Курсты жою |
| POST | `/enrollments` | Студентті курсқа тіркеу |
| GET | `/students/:id/courses` | Студенттің курстарын шығару |

### curl мысалдары

```bash
curl http://localhost:3000/courses

curl -X POST http://localhost:3000/courses \
  -H "Content-Type: application/json" \
  -d '{"title":"SQL негіздері","description":"SQL курсы","hours":40,"teacherId":1}'

curl -X DELETE http://localhost:3000/courses/5
```

## 4. Жоба құрылымы

```text
README.md
package.json
.env.example
.gitignore
sql/
  schema.sql
  seed.sql
  queries.sql
src/
  db.js
  test.js
  server.js
```
