# ToolBox Backend

Основной backend для ToolBox. Здесь живут инструменты (`/tools`) и авторизация (`/auth`).

## Что нужно

- Node.js
- npm
- PostgreSQL


## Первый запуск

Перейди в папку основного backend:

```bash
cd /Users/mac/Desktop/ToolBox/tool-box
```

Установи зависимости:

```bash
npm install
```

Создай или проверь файл `.env`:

```env
NODE_ENV=development
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/toolbox
JWT_SECRET=supersecret
JWT_EXPIRES_IN=604800
HOST=0.0.0.0
PORT=3000
CORS_ORIGIN=*
```

Важно: PostgreSQL должен быть уже запущен, а база `toolbox` должна существовать.

Примени миграции Prisma:

```bash
npm run prisma:migrate
```

Запусти backend:

```bash
npm run dev
```

После запуска API будет доступен по адресу:

```text
http://localhost:3000
```

Для телефона или Expo frontend используй локальный IP компьютера, например:

```text
http://192.168.123.7:3000
```

## Команды

```bash
npm run dev
```

Запускает backend в dev-режиме. Перед стартом автоматически выполняет `prisma generate`.

```bash
npm run build
```

Собирает TypeScript в папку `dist`.

```bash
npm start
```

Запускает собранный backend из `dist`. Перед этим нужно выполнить `npm run build`.

```bash
npm run prisma:migrate
```

Применяет миграции к локальной базе данных.

```bash
npm run prisma:generate
```

Генерирует Prisma Client.

```bash
npm run prisma:studio
```

Открывает Prisma Studio для просмотра данных в базе.

## Авторизация

Авторизация перенесена в основной backend из auth-backend примера и работает через JWT.

### Регистрация

```http
POST /auth/register
Content-Type: application/json
```

Body:

```json
{
  "phone": "77000000000",
  "password": "password123"
}
```

Ответ:

```json
{
  "token": "jwt-token",
  "user": {
    "id": 1,
    "phone": "77000000000"
  }
}
```

### Вход

```http
POST /auth/login
Content-Type: application/json
```

Body:

```json
{
  "phone": "77000000000",
  "password": "password123"
}
```

Ответ:

```json
{
  "token": "jwt-token",
  "user": {
    "id": 1,
    "phone": "77000000000"
  }
}
```

### Текущий пользователь

```http
GET /auth/me
Authorization: Bearer jwt-token
```

Ответ:

```json
{
  "id": 1,
  "phone": "77000000000"
}
```

Если токена нет или он неправильный, backend вернет:

```json
{
  "message": "Unauthorized"
}
```

## Инструменты

### Список инструментов

```http
GET /tools
```

### Один инструмент

```http
GET /tools/:id
```

### Создать инструмент

```http
POST /tools
Content-Type: application/json
```

Body:

```json
{
  "title": "Дрель",
  "description": "Аккумуляторная дрель",
  "price": 3000,
  "deposit": 10000
}
```

### Обновить инструмент

```http
PUT /tools/:id
Content-Type: application/json
```

### Удалить инструмент

```http
DELETE /tools/:id
```

## Подключение frontend

Во frontend в файле `.env` должен быть адрес основного backend:

```env
EXPO_PUBLIC_API_BASE_URL=http://192.168.123.7:3000
```

Если frontend запускается на этом же компьютере в браузере, можно использовать:

```env
EXPO_PUBLIC_API_BASE_URL=http://localhost:3000
```

Если запускаешь на телефоне через Expo, `localhost` не подойдет. Нужно указать IP компьютера в локальной сети.

## Структура

```text
src/app/server.ts          Express server
src/auth                   Авторизация, JWT, login/register/me
src/admin-tool             CRUD инструментов
src/shared/prisma.ts       Prisma Client
prisma/schema.prisma       Prisma schema
prisma/migrations          Миграции базы данных
```
