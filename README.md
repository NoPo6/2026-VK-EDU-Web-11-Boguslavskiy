# Проект: Загрузка картинок и обработка AJAX запросов (ДЗ5)

## Как запустить

1. Склонировать репозиторий.
2. Заменить `.env.example` на `.env` со своими данными, например:
DB_NAME=django_db
DB_USER=german
DB_PASSWORD=qwerty
DB_HOST=db
DB_PORT=5432
SECRET_KEY=django-insecure-fixme-12345
DEBUG=True
3. В терминале выполнить: `docker-compose up --build`
4. Дождаться запуска контейнеров, затем:  
`docker-compose exec web python manage.py migrate`
5. Для заполнения тестовыми данными:  
`docker-compose exec web python manage.py fill_db 10000`
6. Открыть в браузере `http://localhost:8000`
7. Для остановки: `docker-compose down -v`

## Что реализовано

- Аватарка загружается через форму профиля и сохраняется в `MEDIA_ROOT`
- Валидация: размер ≤ 2 МБ, расширения jpg/jpeg/png (ошибки выводятся в форме)
- Лайк вопроса: клик по кнопке отправляет POST на `/api/question-like/` с `question_id`
- Лайк ответа: клик по кнопке отправляет POST на `/api/answer-like/` с `answer_id`
- Только авторизованные могут лайкать
- Обработка ошибок: CSRF (автоматически через куки), невалидный id (404), ошибка сервера (alert)
- Чекбокс «Correct!» доступен только автору вопроса (остальным `disabled`)