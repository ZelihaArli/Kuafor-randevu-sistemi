FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app

COPY pom.xml .
RUN mvn -q -DskipTests dependency:go-offline

COPY src ./src
RUN mvn -q -DskipTests package

FROM eclipse-temurin:21-jre
WORKDIR /app

COPY --from=build /app/target/*.jar app.jar

# Container içinde 8282 kullanılacak
EXPOSE 8282

# Spring Boot'u 8282'de başlat
ENTRYPOINT ["java","-jar","/app/app.jar","--server.port=8282"]