# Stage 1: Build da aplicação
FROM maven:3.9.11-eclipse-temurin-21 AS build
WORKDIR /app

# Copiar pom e baixar dependências primeiro (cache)
COPY pom.xml .
RUN mvn dependency:go-offline -B

# Copiar código fonte
COPY src ./src

# Compilar e empacotar a aplicação
RUN mvn clean package -DskipTests

# Stage 2: Runtime com JDK leve
FROM eclipse-temurin:21-jdk-alpine
WORKDIR /app

# Copiar JAR da build
COPY --from=build /app/target/*.jar /app.jar

# Variáveis de ambiente do Spring
ENV SPRING_PROFILES_ACTIVE=default

# Expor porta do serviço
EXPOSE 8081

# Comando para rodar a aplicação
ENTRYPOINT ["java", "-jar", "/app.jar"]
