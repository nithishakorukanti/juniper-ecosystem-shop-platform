# Juniper Ecosystem Shop Platform

Fullstack proof-of-concept for ecosystem/shop expansion in digital healthcare.

## Stack
- Frontend: React + TypeScript
- API: GraphQL Gateway (Node.js + Apollo Server)
- Recommendation Engine: Go microservice
- Patterns: GraphQL federation-ready schema, gRPC contract stub, Pub/Sub event hooks
- Runtime: Docker Compose + Kubernetes manifests

## Product Scope
- Shop discovery surface for new care products
- Recommendations module collaborating with Data Science outputs
- Web-to-mobile journey parity model (React + React Native readiness)
- Analytics-ready events for ecosystem performance tracking

## Quick Start
### GraphQL Gateway
```bash
cd graphql-gateway
npm install
npm run dev
```

### Web App
```bash
cd web-app
npm install
npm run dev
```

### Go Recommendation Service
```bash
cd recommendation-service-go
go run ./cmd/server
```

### Docker
```bash
docker compose up --build
```

## GitHub
github.com/nithishakorukanti/juniper-ecosystem-shop-platform
