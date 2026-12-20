# RoyalChess

Une plateforme d'échecs en ligne : matchmaking par niveau, parties en temps réel avec chrono et chat, profil avec courbe Elo, analyse Stockfish après la partie.

Projet Yboost à Ynov, mené seul (conception, front, back). État : MVP, bêta prévue.
Le récit complet, avec la semaine où la base de dev a disparu, est sur [alexandreassignon.com/projets/royalchess](https://www.alexandreassignon.com/projets/royalchess).

## Deux règles

**Le serveur a toujours raison.** Le navigateur envoie une intention de coup. Seule l'API décide s'il est légal, et renvoie un refus sinon. Modifier le front ne permet pas de tricher.

**Un seul contrat entre le front et le back.** Les schémas Zod et la liste des événements temps réel vivent dans un paquet partagé. Si l'un change, TypeScript casse des deux côtés avant que ça casse en partie.

## Ce qu'il y a dedans

| Zone | Outils |
|---|---|
| Monorepo | pnpm, Turborepo |
| `apps/web` | Next.js 15, Tailwind, shadcn/ui, Zustand, client Socket.io, chess.js |
| `apps/api` | NestJS, Prisma (PostgreSQL), Socket.io, Redis |
| `packages/shared` | types, schémas Zod, événements Socket.io |
| Jeu | quatre cadences du bullet au classique, classement Glicko-2, analyse Stockfish |
| Outillage | Docker Compose (PostgreSQL 16, Redis 7), un Dockerfile par application, GitHub Actions |

Le détail des choix est dans [ARCHITECTURE.md](ARCHITECTURE.md), la sécurité dans [SECURITY.md](SECURITY.md).

## Lancer le projet

Il faut Node 20 ou plus, pnpm 9 et Docker.

```bash
pnpm install
cp .env.example .env
cp apps/api/.env.example apps/api/.env
docker compose up -d
pnpm --filter @royalchess/api prisma:migrate
pnpm dev
```

`docker compose up -d` démarre PostgreSQL et Redis. `pnpm dev` lance le web et l'API en parallèle.

## Vérifier

```bash
pnpm typecheck
pnpm lint
pnpm test
```

Chaque pull request passe ces étapes dans GitHub Actions, avec un PostgreSQL et un Redis de test.
