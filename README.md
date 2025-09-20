# Mall Online România

Primul mall digital din România - o platformă SaaS completă pentru magazine online organizate pe 5 etaje tematice.

## 🏢 Despre Proiect

Mall Online România este o platformă inovatoare care recreează experiența unui mall fizic în mediul digital. Magazinele sunt organizate pe 5 etaje tematice, fiecare cu subdomenii unice și o experiență de navigare intuitivă.

### Caracteristici Principale

- **5 Etaje Tematice**: Modă & Frumusețe, Electronice & Tech, Casă & Living, Sport & Sănătate, Copii & Specialitate
- **Subdomenii Unice**: `categoria-numar.mallonlineromania.ro`
- **Navigare Intuitivă**: Escalatoare animate între etaje
- **Compliance Românesc**: Integrare eFACTURA, validare CUI, respectarea GDPR
- **Plăți în RON**: Integrare Stripe cu prețuri în lei românești
- **Dashboard Complet**: Pentru merchants și administrare

## 🚀 Tehnologii

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL
- **Authentication**: NextAuth.js
- **Payments**: Stripe
- **Email**: Resend
- **File Upload**: Cloudinary
- **Deployment**: Vercel/Ubuntu VPS

## 📋 Cerințe de Sistem

- Node.js 18+
- PostgreSQL 14+
- npm sau yarn
- Git

## 🛠️ Instalare și Configurare

### 1. Clonează Repository-ul

```bash
git clone <repository-url>
cd mall-online-romania
```

### 2. Instalează Dependențele

```bash
npm install
```

### 3. Configurează Variabilele de Mediu

Copiază fișierul `env.example` în `.env.local`:

```bash
cp env.example .env.local
```

Completează variabilele de mediu:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/mall_online_romania"

# NextAuth
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"

# Stripe
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Email
RESEND_API_KEY="re_..."
FROM_EMAIL="noreply@mallonlineromania.ro"

# Cloudinary
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

# Romanian APIs
ANAF_API_URL="https://api.anaf.ro"
ANAF_CLIENT_ID=""
ANAF_CLIENT_SECRET=""
```

### 4. Configurează Baza de Date

```bash
# Generează clientul Prisma
npm run db:generate

# Rulează migrațiile
npm run db:migrate

# Populează baza de date cu date de test
npm run db:seed
```

### 5. Pornește Aplicația

```bash
npm run dev
```

Aplicația va fi disponibilă la `http://localhost:3000`

## 📁 Structura Proiectului

```
mall-online-romania/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (mall)/            # Rute pentru mall
│   │   │   ├── floor-[id]/    # Pagini pentru fiecare etaj
│   │   │   └── category/      # Pagini pentru categorii
│   │   ├── merchant/          # Rute pentru merchants
│   │   │   ├── register/      # Înregistrare merchant
│   │   │   ├── dashboard/     # Dashboard merchant
│   │   │   └── onboarding/    # Proces de onboarding
│   │   ├── admin/             # Panou de administrare
│   │   ├── api/               # API Routes
│   │   │   ├── auth/          # Autentificare
│   │   │   ├── merchants/     # Management merchants
│   │   │   ├── stores/        # Management magazine
│   │   │   ├── products/      # Management produse
│   │   │   ├── orders/        # Management comenzi
│   │   │   └── webhooks/      # Webhooks (Stripe, etc.)
│   │   └── store/             # Rute pentru magazine individuale
│   │       └── [subdomain]/   # Subdomenii pentru magazine
│   ├── components/            # Componente React
│   │   ├── ui/               # Componente UI de bază
│   │   ├── mall/             # Componente pentru mall
│   │   ├── merchant/         # Componente pentru merchants
│   │   ├── store/            # Componente pentru magazine
│   │   └── admin/            # Componente pentru admin
│   ├── lib/                  # Utilitare și configurații
│   │   ├── prisma.ts         # Client Prisma
│   │   ├── auth.ts           # Configurare NextAuth
│   │   ├── stripe.ts         # Configurare Stripe
│   │   ├── anaf.ts           # Integrare ANAF
│   │   └── utils.ts          # Funcții utilitare
│   └── types/                # Definiții TypeScript
├── prisma/
│   ├── schema.prisma         # Schema baza de date
│   └── seed.ts              # Date de test
├── public/                   # Fișiere statice
└── docs/                    # Documentație
```

## 🗄️ Schema Bazei de Date

### Modele Principale

- **User**: Utilizatori (clienți, merchants, admin)
- **Merchant**: Informații despre merchants
- **Store**: Magazine individuale
- **Product**: Produse din magazine
- **Order**: Comenzi de la clienți
- **OrderItem**: Elemente din comenzi
- **Invoice**: Facturi pentru eFACTURA
- **Subscription**: Abonamente merchants
- **Review**: Recenzii pentru magazine/produse

### Relații

- User → Merchant (1:1)
- Merchant → Store (1:1)
- Store → Product (1:many)
- Store → Order (1:many)
- Order → OrderItem (1:many)
- User → Order (1:many)

## 🎨 Design System

### Culori

- **Primary**: Blue (#3B82F6)
- **Secondary**: Gray (#64748B)
- **Romanian Flag**: Blue (#002B7F), Yellow (#FCD116), Red (#CE1126)

### Tipografie

- **Display**: Poppins (pentru titluri)
- **Body**: Inter (pentru text)

### Componente

- Buttons, Cards, Forms, Modals
- Mall-specific: Floor cards, Escalators, Store listings
- Romanian-specific: CUI validation, County selectors

## 🔧 API Endpoints

### Autentificare
- `POST /api/auth/signin` - Autentificare
- `POST /api/auth/signout` - Deconectare
- `GET /api/auth/session` - Sesiune curentă

### Merchants
- `POST /api/merchants/register` - Înregistrare merchant
- `GET /api/merchants/[id]` - Detalii merchant
- `PUT /api/merchants/[id]` - Actualizare merchant

### Magazine
- `GET /api/stores` - Lista magazine
- `POST /api/stores` - Creare magazin
- `GET /api/stores/[id]` - Detalii magazin
- `PUT /api/stores/[id]` - Actualizare magazin

### Produse
- `GET /api/products` - Lista produse
- `POST /api/products` - Creare produs
- `GET /api/products/[id]` - Detalii produs
- `PUT /api/products/[id]` - Actualizare produs

### Comenzi
- `GET /api/orders` - Lista comenzi
- `POST /api/orders` - Creare comandă
- `GET /api/orders/[id]` - Detalii comandă
- `PUT /api/orders/[id]` - Actualizare comandă

### Webhooks
- `POST /api/webhooks/stripe` - Webhook Stripe
- `POST /api/webhooks/anaf` - Webhook ANAF

## 💳 Integrare Stripe

### Configurare

1. Creează cont Stripe
2. Obține cheile API
3. Configurează webhook-urile
4. Testează plățile

### Webhook Events

- `checkout.session.completed` - Comandă finalizată
- `invoice.payment_succeeded` - Plată reușită
- `customer.subscription.updated` - Abonament actualizat

## 🏛️ Integrare eFACTURA

### ANAF API

- Validare CUI
- Generare XML facturi
- Trimitere către ANAF
- Verificare status

### Format XML

Facturile sunt generate în format XML conform standardului ANAF pentru eFACTURA.

## 🚀 Deployment

### Vercel (Recomandat)

1. Conectează repository-ul la Vercel
2. Configurează variabilele de mediu
3. Deploy automat la push

### Ubuntu VPS

1. Instalează Node.js și PostgreSQL
2. Clonează repository-ul
3. Configurează nginx cu SSL
4. Configurează PM2 pentru proces management

### Docker

```bash
# Build image
docker build -t mall-online-romania .

# Run container
docker run -p 3000:3000 mall-online-romania
```

## 📊 Monitoring și Analytics

### Performance

- Core Web Vitals
- Lighthouse scores
- Database query optimization

### Business Metrics

- Numărul de merchants
- Vânzări totale
- Comenzi procesate
- Rating-uri clienți

## 🔒 Securitate

### Măsuri Implementate

- Validare input pe client și server
- Sanitizare date
- Rate limiting
- CSRF protection
- HTTPS obligatoriu
- GDPR compliance

### Best Practices

- Nu stoca parole în plain text
- Folosește HTTPS în producție
- Actualizează dependențele regulat
- Monitorizează log-urile

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Coverage
npm run test:coverage
```

## 📈 Roadmap

### Faza 1 (Curent)
- [x] Structura de bază
- [x] Autentificare
- [x] Înregistrare merchants
- [x] Dashboard basic

### Faza 2
- [ ] Integrare Stripe completă
- [ ] eFACTURA ANAF
- [ ] Email notifications
- [ ] Mobile app

### Faza 3
- [ ] AI recommendations
- [ ] Advanced analytics
- [ ] Multi-language support
- [ ] API publică

## 🤝 Contribuții

1. Fork repository-ul
2. Creează branch pentru feature
3. Commit modificările
4. Push la branch
5. Creează Pull Request

## 📄 Licență

Acest proiect este licențiat sub MIT License.

## 📞 Suport

Pentru suport tehnic sau întrebări:

- Email: support@mallonlineromania.ro
- Telefon: +40 21 123 4567
- Discord: [Link Discord]

## 🙏 Mulțumiri

- Next.js team pentru framework-ul excelent
- Prisma team pentru ORM-ul intuitiv
- Tailwind CSS pentru design system-ul flexibil
- Comunitatea open source pentru inspirație

---

**Mall Online România** - Primul mall digital din România 🇷🇴