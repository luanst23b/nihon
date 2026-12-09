# Entity Relationship Diagram — Nihon Learning Platform

```mermaid
erDiagram
  User ||--o{ UserProgress : tracks
  User ||--o{ SrsCard : reviews
  User ||--o{ TestAttempt : takes
  User ||--o{ Comment : writes

  Course ||--o{ Lesson : contains
  Lesson ||--o{ Vocabulary : teaches
  Lesson ||--o{ Grammar : explains
  Lesson ||--o{ UserProgress : recorded_for
  Lesson ||--o{ Comment : has

  Vocabulary }o--o{ Kanji : uses
  Vocabulary ||--o{ SrsCard : scheduled_in

  Test ||--o{ Question : has
  Test ||--o{ TestAttempt : attempted_in

  Comment ||--o{ Comment : replies_to
```

