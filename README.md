# WhatsApp API Autotests

![Tests](https://img.shields.io/badge/tests-12%20passed-brightgreen)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Jest](https://img.shields.io/badge/Jest-29.0-orange)

Автотесты для API WhatsApp через сервис GREEN-API. Проект включает полный набор тестов для отправки и получения сообщений.

## 🚀 Функциональность

- ✅ Отправка текстовых сообщений
- ✅ Получение истории чата  
- ✅ Проверка авторизации инстанса
- ✅ Валидация обязательных полей
- ✅ Проверка статус кодов (200, 400)
- ✅ Гибкая конфигурация через .env

## 📋 Требования

- Node.js 18+
- Аккаунт GREEN-API
- WhatsApp инстанс

## ⚙️ Установка

1. Клонируйте репозиторий:
```bash
git clone https://github.com/your-username/whatsapp-api-tests.git
cd whatsapp-api-tests
```

2. Установите зависимости:
```bash
npm install
```

3. Настройте окружение:
```bash
cp .env.example .env
```

4. Заполните .env файл:
```env
GREEN_API_BASE_URL=https://7103.api.green-api.com
GREEN_API_ID_INSTANCE=your_instance_id
GREEN_API_TOKEN_INSTANCE=your_api_token
TEST_CHAT_ID=79001234567@c.us
```

## 🧪 Запуск тестов
Все тесты:

```bash
npm test
```

С покрытием кода:

```bash
npm run test:coverage
```

В режиме watch:

```bash
npm run test:watch
```

## 📁 Структура проекта

```text
src/
├── api/                 # API клиенты
│   ├── client.ts        # Базовый HTTP клиент
│   ├── sendMessage.ts   # Отправка сообщений
│   ├── getChatHistory.ts # История чата
│   └── getStateInstance.ts # Статус инстанса
├── tests/              # Автотесты
│   ├── sendMessage.test.ts
│   ├── getChatHistory.test.ts
│   └── getStateInstance.test.ts
├── config/             # Конфигурация
│   └── config.ts
└── types/              # TypeScript типы
    └── api.types.ts
```
	
## 🧩 API Методы

getStateInstance()

	Проверяет авторизацию инстанса

		Тесты:

			Статус код 200

			Инстанс авторизован

sendMessage()

	Отправляет текстовое сообщение

		Тесты:

			Успешная отправка (200)

			Отсутствует chatId (400)

			Отсутствует message (400)

			Пустое сообщение (400)

			Неверный формат chatId (400)

getChatHistory()
	Получает историю сообщений чата

		Тесты:

			Успешное получение (200)

			Возвращает массив сообщений

			Отсутствует chatId (400)

			Неверный формат chatId (400)

			Поиск отправленного сообщения в истории

## 🔧 Конфигурация
Все настройки вынесены в .env файл:


Переменная	Описание	Пример
```
GREEN_API_BASE_URL	Базовый URL API	https://7103.api.green-api.com
GREEN_API_ID_INSTANCE	ID инстанса	123456789
GREEN_API_TOKEN_INSTANCE	Токен API	abc123def456
TEST_CHAT_ID	ID чата для тестов	79001234567@c.us
```
## 🛠 Технологии
Jest - тестовый фреймворк

TypeScript - типизация

Axios - HTTP клиент

Dotenv - управление переменными окружения

## 📊 Результаты тестирования
```text
Test Suites: 3 passed, 3 total
Tests:       12 passed, 12 total
Time:        13.48 s
```

Все тесты проходят проверки:

✅ Статус коды 200/400

✅ Валидация обязательных полей

✅ Проверка авторизации

✅ Корректность структуры ответов

## 📄 Лицензия
MIT