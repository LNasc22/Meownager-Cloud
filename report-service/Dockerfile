# === Etapa 1: Build ===
FROM maven:3.9.11-eclipse-temurin-21 AS build

# Diretório de trabalho dentro do container
WORKDIR /app

# Copiar o pom.xml e o código-fonte
COPY pom.xml .
COPY src ./src

# Configurar variáveis de ambiente para evitar problemas de locale
ENV LANG=C.UTF-8
ENV LC_ALL=C.UTF-8

# Fazer o build (gera o .jar)
RUN mvn clean package -DskipTests

# === Etapa 2: Runtime ===
FROM eclipse-temurin:21-jdk-alpine

WORKDIR /app
VOLUME /tmp

# Copiar o .jar gerado na etapa de build
COPY --from=build /app/target/*.jar /app/app.jar

# Variáveis de ambiente padrão
ENV SERVER_PORT=3002
ENV SPRING_PROFILES_ACTIVE=docker
ENV SPRING_CLOUD_CONSUL_HOST=meownager-consul
ENV SPRING_CLOUD_CONSUL_PORT=8500

# Expor a porta
EXPOSE 3002

# Rodar o serviço
ENTRYPOINT ["java","-jar","/app/app.jar"]
