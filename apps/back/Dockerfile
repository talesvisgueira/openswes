FROM node:20-alpine as build
WORKDIR /app
ARG configuration=production
RUN npm cache clean --force
COPY . .

RUN npm install
#RUN npm update
RUN npm run build

#FROM node:lts AS builder
#WORKDIR /app
#USER root
#COPY package.json yarn.lock* package-lock.json* pnpm-lock.yaml* ./
#COPY package*.json ./
#RUN npm install
#COPY src/ ./
#COPY . .
#RUN npm install
#RUN npm run build

FROM node:20-alpine
WORKDIR /app
#COPY --from=builder /app /app
COPY --from=build /app/data ./data
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
USER node

ENTRYPOINT ["node","dist/main.js"]
EXPOSE 3000

#CMD ["node", "dist/main.js"]
#CMD ["tail","-f","/dev/null"]
#ENTRYPOINT ["npm","rum","start:prod"]
