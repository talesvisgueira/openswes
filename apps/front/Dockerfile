FROM node:20-alpine as node
ARG configuration=production
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build -- --configuration $configuration

FROM nginx:alpine
COPY ./nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=node /app/dist/race-frontend/browser /usr/share/nginx/html
