# 1. Basis Image
FROM node:20-alpine
# Basis: Linux Alpine + Node 20

# 2. Arbeitsverzeichnis im Container
WORKDIR /app
# setzt das Arbeitsverzeichnis im Container

# 3. package.json kopieren
COPY package.json package-lock.json ./
# getrennt von 4., falls Code sich ändert aber nicht die Dependencies 

# 4. dependencies installieren (Build-Zeit)
RUN npm ci

# 5. restlichen Code kopieren
COPY . .
# kopiert den Code in den Container

# 6. Port dokumentieren
EXPOSE 3000
# nur Dokumentation, öffnet keinen Port: 
# "Dieser Container erwartet Traffic auf 3000"

# 7. Startbefehl (Runtime)
CMD ["npm", "start"]
# läuft bei docker run