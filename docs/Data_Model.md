| Таблица       | Поля                                                | Описание              |
| ------------- | --------------------------------------------------- | --------------------- |
| users     | id, name, email, password, role                     | Роли: admin, employee |
| documents | id, title, file_path, upload_date, uploader_id      | Загруженные файлы     |
| questions | id, user_id, question_text, answer_text, created_at | История запросов      |
| tokens    | id, user_id, jwt_token, expiration                  | Авторизация           |
| logs      | id, user_id, action, timestamp                      | Системная активность  |
