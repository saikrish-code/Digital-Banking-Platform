# Apex Bank - Digital Banking Platform (Neobank)

Apex Bank is a comprehensive, production-ready, cloud-native Digital Banking Platform built from scratch. It features a Next.js 14 client application and a Java Spring Boot microservices backend coordinating multi-currency transactions, card control systems, real-time WebSocket alerts, and an AI-driven personal financial advisor.

---

## Technical Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **State Management**: Zustand
- **Styling**: TailwindCSS & custom neon glassmorphism CSS
- **Animation**: Framer Motion
- **Icons**: Lucide React

### Backend (Microservices)
- **Core Framework**: Java Spring Boot 3.2.5 & Spring Cloud
- **Security**: Spring Security & BCrypt
- **Service Discovery**: Netflix Eureka
- **Central Configuration**: Spring Cloud Config Server
- **Routing & Filter Gateway**: Spring Cloud Gateway & Reactive JWT filters
- **Database Access**: Spring Data JPA
- **Signature Auth**: JJWT

### Middleware & Data
- **Database**: PostgreSQL 15 (Relational schemas)
- **Caching & Locks**: Redis 7 (Transaction idempotency tokens)
- **Message Broker**: Apache Kafka (Transaction event logs streaming)

### DevOps & Cloud Infrastructure
- **Containerization**: Docker & Docker Compose orchestration
- **Orchestration**: Kubernetes Deployments, Service LoadBalancers
- **Cloud IaC**: Terraform (EKS, RDS, ElastiCache, MSK)

---

## Architectural Mapping

```mermaid
graph TD
    Client[Next.js Frontend] -->|HTTPS / WSS| Gateway[Gateway Service: 8080]
    Gateway -->|Forward Auth| Discovery[Eureka Server: 8761]
    
    Gateway --> AuthSvc[Authentication & User: 8081]
    Gateway --> WalletSvc[Wallet & Exchange: 8082]
    Gateway --> AccountSvc[Account & Card: 8083]
    Gateway --> TransSvc[Transaction: 8084]
    Gateway --> NotificationSvc[Notification WebSocket: 8085]
    Gateway --> AISvc[AI Analytics: 8086]
    
    AuthSvc --> DB[(PostgreSQL)]
    WalletSvc --> DB
    AccountSvc --> DB
    TransSvc --> DB
    TransSvc --> Redis[(Redis Idempotency)]
    
    TransSvc -->|Publish Event| Kafka{Kafka}
    Kafka -->|Consume| NotificationSvc
    Kafka -->|Consume| AISvc
```

---

## Directory Structure

```text
├── backend/
│   ├── pom.xml                # Parent POM orchestrating dependency versions
│   ├── eureka-server/         # Netflix Eureka registry server
│   ├── config-server/         # Spring Cloud central configurations
│   ├── gateway-service/       # API Gateway routing & security
│   ├── auth-service/          # Users management & JWT auth
│   ├── wallet-service/        # Balances and currency exchanges
│   ├── account-service/       # Checking/savings accounts and cards
│   ├── transaction-service/   # Money transfers & Redis locking
│   ├── notification-service/  # WebSocket broadcast listeners
│   └── ai-service/            # Budgets, targets and NLP chatbot
├── frontend/
│   ├── src/app/               # Next.js App Router views (Dashboard, Cards, Budgets)
│   ├── src/store/             # Zustand state store
│   └── package.json           # Frontend dependencies
├── docker/
│   └── docker-compose.yml     # Local orchestration stack config
├── k8s/
│   └── deployment.yaml        # Kubernetes manifest files
├── terraform/
│   └── main.tf                # AWS IaC configuration
└── docs/
    └── db-schema.sql          # Normalized PostgreSQL schemas DDL
```

---

## API Routing Guide

| Service | Route Pattern | Description | Auth Required |
|---|---|---|---|
| **Auth** | `POST /api/v1/auth/register` | Sign up new users | No |
| **Auth** | `POST /api/v1/auth/login` | Authenticate and verify MFA | No |
| **Auth** | `POST /api/v1/auth/refresh` | Refresh JWT tokens | No |
| **User** | `GET /api/v1/users/profile` | Retrieve user profile data | Yes |
| **Wallet** | `GET /api/v1/wallets` | Retrieve multi-currency wallets | Yes |
| **Wallet** | `POST /api/v1/wallets/convert` | Hold / Convert FX balances | Yes |
| **Account**| `GET /api/v1/accounts` | Fetch Checking / Savings balances | Yes |
| **Cards** | `POST /api/v1/accounts/{id}/cards` | Issue physical/virtual debit cards | Yes |
| **Cards** | `POST /api/v1/accounts/cards/{id}/freeze` | Freeze/Activate cards | Yes |
| **AI** | `GET /api/v1/ai/health-score` | Retrieve calculated health scores | Yes |
| **AI** | `POST /api/v1/ai/chat` | Send queries to NLP financial advisor | Yes |

---

## Local Verification Guide

1. **Prerequisites**: Ensure you have Java 17+, Node.js 18+, and Docker Desktop installed.
2. **Build Backend**:
   ```bash
   cd backend
   mvn clean package -DskipTests
   ```
3. **Boot Infrastructure**:
   ```bash
   cd ../docker
   docker-compose up -from-scratch --build
   ```
4. **Boot Frontend**:
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```
   Open `http://localhost:3000` in your web browser.
