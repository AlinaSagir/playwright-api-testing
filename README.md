# 🔌 REST API Testing Framework / Restful-Booker
[![Playwright Tests](https://github.com/AlinaSagir/playwright-api-testing/actions/workflows/playwright.yml/badge.svg)](https://github.com/AlinaSagir/playwright-api-testing/actions/workflows/playwright.yml)

Набор автоматизированных тестов для REST API сервиса бронирования [Restful-Booker](https://restful-booker.herokuapp.com/), построенный на базе **Playwright (`APIRequestContext`)** без запуска браузера.

В проекте реализованы функциональные, негативные и контрактные проверки API:
* **Полный жизненный цикл данных (CRUD):** создание, чтение, полное и частичное обновление, удаление сущности (`POST` → `GET` → `PUT` → `PATCH` → `DELETE`).
* **Авторизация и безопасность:** генерация токена (`POST /auth`), проверка запрета доступа без валидного токена (`403 Forbidden`) и обработка несуществующих ресурсов (`404 Not Found`).
* **Контрактное тестирование:** валидация структуры, типов данных, форматов дат (`YYYY-MM-DD`) и опциональных полей JSON-ответа.

---

## ⚙️ Стек и архитектурные решения

* **Фреймворк:** Playwright Test (JavaScript / ES Modules, фикстура `request`)
* **Архитектура:** API Client (`api/`) — инкапсуляция HTTP-запросов, заголовков и эндпоинтов отдельно от тестовых сценариев
* **Изоляция данных и Teardown:** вынос тестовых payload-объектов в `test-data/` и гарантированная очистка созданных записей через блок `try ... finally`
* **Конфигурация окружений:** поддержка динамической смены стенда через переменную окружения `process.env.BASE_URL`
* **CI/CD:** GitHub Actions workflow для автоматического прогона API-тестов при `push` и `pull_request`

## 📁 Структура проекта

```text
playwright-api-testing/
├── .github/workflows/
│   └── playwright.yml            # Конфигурация CI/CD (GitHub Actions)
├── api/
│   └── BookingApiClient.js       # Клиент для работы с эндпоинтами /auth и /booking
├── assets/
│   └── report.png                # Скриншот HTML-отчёта для README
├── schemas/
│   └── booking.schema.js         # Контрактная валидация JSON-схемы ответа
├── test-data/
│   └── bookingData.js            # Тестовые данные (payloads) для создания и обновления
├── tests/
│   ├── healthcheck.spec.js       # Smoke-проверка доступности сервиса (GET /ping)
│   ├── auth.spec.js              # Позитивная и негативная авторизация (POST /auth)
│   ├── booking-crud.spec.js      # Сквозной сценарий CRUD (POST -> GET -> PUT -> PATCH -> DELETE)
│   ├── booking-negative.spec.js  # Негативные проверки (403 / 404) с очисткой данных
│   └── booking-contract.spec.js  # Контрактная проверка типов и форматов ответа
└── playwright.config.js          # Настройка baseURL и стандартных HTTP-заголовков
```

---

## 🧪 Покрытие тестами

* **Healthcheck (`healthcheck.spec.js`):** проверка работоспособности API (`GET /ping` → `201 Created`).
* **Авторизация (`auth.spec.js`):** получение валидного токена при верных кредах и проверка отказа (`Bad credentials`) без выдачи токена при неверном пароле.
* **Жизненный цикл брони (`booking-crud.spec.js`):** создание брони (`POST`), сверка сохранённых данных (`GET`), полная перезапись (`PUT`), точечное изменение цены (`PATCH`) и удаление (`DELETE` + проверка `404`).
* **Негативные сценарии (`booking-negative.spec.js`):** запрос несуществующего ID (`404 Not Found`) и попытка изменить/удалить чужую бронь без токена (`403 Forbidden`).
* **Контракт API (`booking-contract.spec.js`):** проверка обязательных и опциональных полей JSON-схемы ответа `POST /booking`.

---

## 🚀 Локальный запуск

1. **Клонируйте репозиторий и перейдите в папку проекта:**
   ```bash
   git clone https://github.com/AlinaSagir/playwright-api-testing
   cd playwright-api-testing
   ```

2. **Установите зависимости:**
   ```bash
   npm install
   ```

3. **Запустите все API-тесты:**
   ```bash
   npx playwright test
   ```
   * Запуск на другом стенде (PowerShell / Bash):
     ```bash
     # Windows PowerShell:
     $env:BASE_URL="https://restful-booker.herokuapp.com/"; npx playwright test

     # Linux / macOS (Bash):
     BASE_URL=https://restful-booker.herokuapp.com/ npx playwright test
     ```

4. **Просмотр HTML-отчёта после прогона:**
   ```bash
   npx playwright show-report
   ```

---

## 📊 Пример отчёта (Playwright HTML Report)

![Playwright HTML Report](assets/report.png)