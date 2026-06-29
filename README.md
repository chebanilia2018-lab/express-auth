# Express Auth Project

Учебный проект, выполненный в рамках изучения Node.js и Express.js.

Проект показывает работу со статическими файлами, cookies и JWT авторизацией.

---

## Используемые технологии

- Node.js
- Express.js
- EJS
- Pug
- bcrypt
- jsonwebtoken
- cookie-parser
- dotenv

---

## Структура проекта

- /public — статические файлы (css, favicon)
- /views — шаблоны EJS и PUG
- server.js — основной файл сервера

---

## Установка проекта

1. Клонировать репозиторий:

git clone https://github.com/chebanilia2018-lab/express-auth.git

2. Установить зависимости:
``` bash
npm install
```
3. Создать файл `.env`:

SECRET_KEY=super_secret_key

4. Запустить проект:
``` bash
npm start
```
---

## Запуск сервера

После запуска сервер будет доступен по адресу:

http://localhost:3000

---

## Функционал проекта

### 1. Статические файлы
- используется express.static
- favicon подключён на всех страницах

---

### 2. Cookies (тема сайта)
- можно менять тему (light / dark)
- тема сохраняется в cookies
- используется cookie-parser

Маршруты:
- /theme/light
- /theme/dark

---

### 3. Авторизация (JWT)

- регистрация пользователя
- логин с проверкой пароля
- пароли хешируются bcrypt
- JWT создаётся при входе
- хранится в httpOnly cookie
- есть middleware защиты

Маршруты:
- /register
- /login
- /private
- /logout

---

### 4. Шаблоны
- EJS — основные страницы
- PUG — страница профиля

---

## Защищённая страница

/private

Доступ только после входа в систему.

---

## Автор

Учебный проект Node.js + Express.js