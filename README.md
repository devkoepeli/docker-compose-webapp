# Compose Webapp (Stand: Ende Phase 3)

Full-stack Webapp zum Lernen von Docker, docker-compose und manuellem VPS-Deployment  
(ohne Domain, ohne Reverse Proxy, ohne HTTPS).

## Stack

- **frontend**: Vite → Build → nginx (Port 80)
- **api**: Node.js Backend (Port 3000)
- **mongo**: MongoDB mit persistentem Volume
- **Orchestrierung**: docker-compose

## Architektur

Browser → Frontend (nginx:80)
↓
API (node:3000)
↓
MongoDB (intern)

- Frontend und API sind öffentlich erreichbar  
- Mongo läuft nur im internen Docker-Netzwerk  
- Persistente Daten im Volume `mongo-data`

---

## Lokale Entwicklung

### 1. Env-Datei

```bash
cp .env.example .env
````

### 2. Start

```bash
docker compose build
docker compose up
```

Frontend:
[http://localhost:8080](http://localhost:8080)

API:
[http://localhost:3000](http://localhost:3000)

Stop:

```bash
docker compose down
```

Logs:

```bash
docker compose logs -f
```

---

## VPS Deployment (ohne Domain)

### Voraussetzungen

* Ubuntu VPS
* Docker + docker compose installiert
* Ports 80 und 3000 offen

### Projekt auf Server

```bash
cd /opt
git clone <repo-url> compose-webapp
cd compose-webapp
cp .env.example .env
```

`.env` anpassen (Server-IP statt localhost).

### Start

```bash
docker compose build
docker compose up -d
```

Frontend:
http://SERVER_IP

API:
http://SERVER_IP:3000

Logs:

```bash
docker compose logs -f
```

Stop:

```bash
docker compose down
```

---

## Update / Redeploy

```bash
cd /opt/compose-webapp
git pull
docker compose build
docker compose up -d
```

---

## Persistenz

Mongo speichert Daten im Volume:

```
mongo-data
```

Container können gelöscht werden, Daten bleiben erhalten.

---

## Hinweise

* `.env` wird **nicht** versioniert
* Keine Domain, kein HTTPS
* Kein Reverse Proxy
* Fokus: Docker Compose & manuell deployen
* Container starten automatisch neu (`restart: unless-stopped`)

---

## Projektstruktur

```
compose-webapp/
├─ api/
├─ frontend/
├─ docker-compose.yml
├─ .env.example
└─ .env   (nicht im Repo)
```