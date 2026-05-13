# Stage 1: build
FROM node:20 AS build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

ARG VITE_API_URL
ARG VITE_KEYCLOAK_URL

# Create actual .env file inside container
RUN echo "VITE_API_URL=$VITE_API_URL" > .env && \
    echo "VITE_KEYCLOAK_URL=$VITE_KEYCLOAK_URL" >> .env

# Optional debug
RUN cat .env

RUN npm run build

# Stage 2: nginx
FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]