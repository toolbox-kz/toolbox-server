# ToolBox Backend

Backend на NestJS с PostgreSQL и Prisma.

Сервер находится в папке [server](/Users/mac/Desktop/ToolBox/tool-box/server).

## Требования

- Node.js 20+
- npm
- Docker Desktop

## Установка

```bash
cd /Users/mac/Desktop/ToolBox/tool-box/server
npm install
```

## Конфигурация

Пример `.env`:

```env
NODE_ENV=development
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/toolbox
JWT_SECRET=supersecret
JWT_EXPIRES_IN=604800
HOST=0.0.0.0
PORT=3000
CORS_ORIGIN=*
```

## Запуск

Поднять базу:

```bash
npm run db:up
```

Применить миграции:

```bash
npm run prisma:deploy
```

Запустить сервер:

```bash
npm run start:dev
```

Остановить базу:

```bash
npm run db:down
```

## Полезные команды

```bash
npm run prisma:generate
npm run prisma:studio
npm run build
```

## Auth endpoints

- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`
