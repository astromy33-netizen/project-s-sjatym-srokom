# Архитектура интернет-магазина

## 1. Цели
- Быстрый запуск MVP и возможность масштабирования без полного переписывания.
- Поддержка ключевых сценариев: каталог, корзина, заказ, оплата, доставка, возвраты.
- Надежность при пиковых нагрузках (акции, распродажи).

## 2. Подход
Рекомендуемая стратегия: **модульный монолит + выделение сервисов по мере роста**.

Почему:
- MVP быстрее и дешевле в разработке/поддержке.
- Границы доменов проектируются сразу, поэтому переход к микросервисам контролируемый.

## 3. Логическая схема
```mermaid
flowchart LR
    U[Пользователь Web/Mobile] --> CDN[CDN + WAF]
    CDN --> FE[Frontend App]
    FE --> BFF[BFF / API Gateway]

    BFF --> AUTH[Auth]
    BFF --> CAT[Catalog]
    BFF --> SRCH[Search]
    BFF --> CART[Cart]
    BFF --> ORD[Order]
    BFF --> PAY[Payment Adapter]
    BFF --> INV[Inventory]
    BFF --> SHIP[Shipping Adapter]
    BFF --> NOTIF[Notification]
    BFF --> ADM[Admin]

    CAT --> PG[(PostgreSQL)]
    CART --> REDIS[(Redis)]
    ORD --> PG
    INV --> PG
    AUTH --> PG
    SRCH --> ES[(Elasticsearch/OpenSearch)]
    PAY --> MQ[(RabbitMQ/Kafka)]
    ORD --> MQ
    NOTIF --> MQ
    NOTIF --> SMTP[Email/SMS/Push providers]
```

## 4. Доменные модули
- `Auth`: регистрация, вход, роли (`customer`, `admin`, `support`), JWT + refresh.
- `Catalog`: товары, категории, атрибуты, медиа, цены.
- `Search`: полнотекстовый и фасетный поиск.
- `Cart`: корзина гостя и пользователя, промокоды, резерв цен.
- `Order`: оформление, статусы заказа, возвраты.
- `Payment Adapter`: интеграция с платежным провайдером, webhooks, идемпотентность.
- `Inventory`: остатки, резервы, списание.
- `Shipping Adapter`: расчет и создание отправок.
- `Notification`: email/SMS/push по событиям.
- `Admin`: управление каталогом, заказами, контентом, промо.

## 5. Хранилища
- `PostgreSQL` (основная OLTP БД): пользователи, товары, заказы, платежи, остатки.
- `Redis`: корзины, кэш карточек/категорий, rate-limit, сессии.
- `Elasticsearch/OpenSearch` (опционально для MVP): быстрый поиск.
- `Object Storage` (S3-совместимое): изображения товаров.
- `RabbitMQ/Kafka`: асинхронные события (`order.created`, `payment.captured`, `stock.reserved`).

## 6. Ключевые потоки
### 6.1 Оформление заказа
1. Клиент подтверждает корзину.
2. `Order` валидирует цены и остатки.
3. `Inventory` резервирует товары.
4. `Payment Adapter` инициирует оплату.
5. После webhook оплаты: `Order` меняет статус на `paid`.
6. `Shipping Adapter` создает отправку.
7. `Notification` отправляет подтверждение клиенту.

### 6.2 Отмена/неуспех оплаты
1. `Payment Adapter` получает статус отказа/таймаута.
2. `Order` переводит заказ в `payment_failed`/`cancelled`.
3. `Inventory` снимает резерв.
4. `Notification` сообщает пользователю.

## 7. Нефункциональные требования
- Идемпотентность: все операции оплаты и создания заказа по `Idempotency-Key`.
- Наблюдаемость: централизованные логи, метрики, трассировка (`OpenTelemetry`).
- Безопасность: TLS, WAF, защита webhook-подписей, шифрование секретов.
- Производительность: CDN, кэш карточек, пагинация, read-replica для PostgreSQL.
- Надежность: retries с backoff, outbox pattern для событий, DLQ в брокере.

## 8. API-контракты (черновой набор)
- `GET /api/catalog/products`
- `GET /api/catalog/products/{id}`
- `POST /api/cart/items`
- `GET /api/cart`
- `POST /api/checkout`
- `POST /api/payments/webhook`
- `GET /api/orders/{id}`
- `POST /api/admin/products`

## 9. Поэтапный запуск
### Этап 1 (MVP, 4-8 недель)
- Модульный монолит: `Auth`, `Catalog`, `Cart`, `Order`, `Payment Adapter`, `Admin`.
- PostgreSQL + Redis.
- Поиск через PostgreSQL (`ILIKE`/индексы), без отдельного search-движка.

### Этап 2 (рост трафика)
- Выделить `Search` и `Notification`.
- Ввести брокер сообщений, outbox/inbox.
- Отдельный воркер для webhook и email.

### Этап 3 (масштаб)
- Выделить `Order`/`Inventory` в отдельные сервисы.
- Read-model для аналитики.
- Multi-region CDN и масштабирование по нагрузке.

## 10. Базовая структура репозитория
```text
/apps
  /frontend
  /backend
/modules
  /auth
  /catalog
  /cart
  /order
  /payment
  /inventory
  /shipping
  /notification
  /admin
/packages
  /contracts
  /shared
/infra
  /docker
  /k8s
  /terraform
/docs
```

## 11. Технологический стек (рекомендуемый)
- Frontend: Next.js (SSR/ISR для SEO и скорости).
- Backend: Node.js (NestJS/Fastify) или Go (Gin/Fiber).
- БД: PostgreSQL.
- Кэш: Redis.
- Очереди: RabbitMQ (проще на старте) или Kafka (для высокого throughput).
- Инфраструктура: Docker + Kubernetes (по мере роста), CI/CD через GitHub Actions/GitLab CI.

## 12. Риски и контроль
- Риск: сложные интеграции платежей. Контроль: изоляция в `Payment Adapter`, sandbox-тесты.
- Риск: гонки по остаткам. Контроль: транзакции + optimistic locking.
- Риск: замедление каталога. Контроль: кэш + индексирование + асинхронная индексация поиска.
