#FROM node:20-alpine

#WORKDIR /app

#COPY package.json package-lock.json ./

#RUN npm ci

#COPY . .

#EXPOSE 5173

#CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]

# Multi-stage:

# --- Build Stage ---
FROM node:20-alpine AS build
WORKDIR /app

# erst Dependencies, dann Code, dann Build-konfig, dann build
COPY package*.json ./
RUN npm ci 

COPY . .

ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build

# --- Serve Stage ---
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]