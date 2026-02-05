# E-Ticaret Backend API (NestJS)

Wibesoft Backend Developer teknik değerlendirme görevi — NestJS ile E-Ticaret Backend API.

## Teknolojiler

- **NestJS** (TypeScript) – Backend framework
- **PostgreSQL** – Veritabanı
- **TypeORM** – ORM
- **Swagger (OpenAPI)** – API dokümantasyonu
- **class-validator / class-transformer** – DTO ve validation
- **JWT & Passport** – Kimlik doğrulama (bonus)
- **bcrypt** – Şifre hash
- **ConfigModule** – Ortam değişkenleri (.env)

## Gereksinimler

- **Node.js 18+** – Uygulama Node.js üzerinde çalışır (NestJS bir Node.js framework’üdür)
- **Docker** – PostgreSQL veritabanı Docker ile çalıştırılmıştır
- **PostgreSQL** – Veritabanı (Docker container veya yerel kurulum)
- **npm** veya yarn

## Kurulum ve Çalıştırma

1. Repoyu klonlayıp proje klasörüne girin:

```bash
git clone <repo-url>
cd BackendTask
```

2. Bağımlılıkları yükleyin:

```bash
npm install
```

3. `.env` oluşturun: `.env.example` dosyasını kopyalayıp `.env` adıyla kaydedin; veritabanı bilgileri ve `JWT_SECRET` değerlerini kendi ortamınıza göre düzenleyin.

4. PostgreSQL’i Docker ile çalıştırın ve veritabanını oluşturun:

```bash
docker run -d \
  --name postgres-ecommerce \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=your_password \
  -e POSTGRES_DB=ecommerce \
  -p 5432:5432 \
  postgres:16-alpine
```

(`POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` değerleri `.env` dosyasındaki `DATABASE_*` değişkenleriyle aynı olmalı. Veritabanı image içinde otomatik oluşturulur.)

5. Uygulamayı başlatın:

```bash
npm run start:dev
```

6. API: **http://localhost:3000/api** | Swagger: **http://localhost:3000/api/docs**

## API Özeti

Tüm ID’ler sıralı sayıdır (1, 2, 3…): ürün, sepet, sipariş, kullanıcı.

### Ürün

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| GET | /api/products | Liste |
| GET | /api/products/:id | Detay (id sayı) |
| POST | /api/products | Oluştur |
| PATCH | /api/products/:id | Güncelle |
| DELETE | /api/products/:id | Sil |

### Sepet (session: `x-cart-id` header)

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| POST | /api/cart/items | Ekle (body: productId, quantity — sayı) |
| GET | /api/cart | Listele (header: x-cart-id) |
| PATCH | /api/cart/items/:productId | Adet güncelle |
| DELETE | /api/cart/items/:productId | Çıkar |

### Auth (Bonus)

| Method | Endpoint |
|--------|----------|
| POST | /api/auth/register |
| POST | /api/auth/login |
| GET | /api/auth/me (Bearer token) |

### Sipariş (Bonus)

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| POST | /api/orders | Oluştur (body: cartId — sayı) |
| GET | /api/orders | Liste |
| GET | /api/orders/:id | Detay (id sayı) |


