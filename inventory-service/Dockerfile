# === Etapa 1: Build do código ===
FROM node:20-alpine AS build

# Diretório de trabalho dentro do container
WORKDIR /app

# Copiar package.json e package-lock.json (ou yarn.lock)
COPY package*.json ./

# Instalar dependências
RUN npm install --frozen-lockfile

# Copiar todo o código do projeto
COPY . .

# Compilar TypeScript
RUN npm install -g @nestjs/cli
RUN npm run build


# Compilar TypeScript
RUN npm run build

# === Etapa 2: Runtime ===
FROM node:20-alpine

WORKDIR /app

# Copiar node_modules e código compilado do build
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/package*.json ./

# Variáveis de ambiente padrão
ENV PORT=3001
ENV MONGO_HOST=mongodb
ENV CONSUL_HOST=consul

# Expor a porta que o serviço vai rodar
EXPOSE 3001

# Comando para iniciar o serviço
CMD ["node", "dist/main.js"]
