# Use a lightweight Java runtime
FROM eclipse-temurin:21-jre

WORKDIR /app

# Copy the ALREADY BUILT jar file from your local target folder into the container
COPY target/*.jar app.jar

# Create the shared data lake directory
RUN mkdir data_lake

EXPOSE 8080

CMD ["java", "-jar", "app.jar"]