package com.queryengine;

// --- Spring Boot & Web Imports ---
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

// --- File Upload Limits ---
import jakarta.servlet.MultipartConfigElement;
import org.springframework.boot.web.servlet.MultipartConfigFactory;
import org.springframework.util.unit.DataSize;

// --- gRPC Imports ---
import com.queryengine.grpc.ApproximateQueryServiceGrpc;
import com.queryengine.grpc.QueryRequest;
import com.queryengine.grpc.QueryResponse;
import io.grpc.ManagedChannel;
import io.grpc.ManagedChannelBuilder;

// --- Standard Java Imports ---
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.HashMap;
import java.util.Map;

@SpringBootApplication
@RestController
@CrossOrigin(origins = "*") // Allows the React frontend to communicate with Java safely
public class App {

    public static void main(String[] args) {
        SpringApplication.run(App.class, args);
        System.out.println("🚀 Java Brain Online - Listening on Port 8080");
    }

    /**
     * Configuration Bean to allow massive datasets (up to 500MB) to be uploaded
     * without Spring Boot throwing a FileSizeLimitExceededException.
     */
    @Bean
    public MultipartConfigElement multipartConfigElement() {
        MultipartConfigFactory factory = new MultipartConfigFactory();
        factory.setMaxFileSize(DataSize.ofMegabytes(500));
        factory.setMaxRequestSize(DataSize.ofMegabytes(500));
        return factory.createMultipartConfig();
    }

    /**
     * DATA LAKE UPLOAD ENDPOINT
     * Receives CSV files from the frontend and stores them safely in the /data_lake directory.
     */
    @PostMapping("/api/upload")
    public Map<String, String> handleFileUpload(@RequestParam("file") MultipartFile file) {
        Map<String, String> response = new HashMap<>();
        try {
            // Dynamically create the data_lake folder in the project root if it doesn't exist
            Path uploadDir = Paths.get(System.getProperty("user.dir"), "data_lake");
            if (!Files.exists(uploadDir)) {
                Files.createDirectories(uploadDir);
            }

            // Save the file
            Path destination = uploadDir.resolve(file.getOriginalFilename());
            Files.copy(file.getInputStream(), destination, StandardCopyOption.REPLACE_EXISTING);

            response.put("status", "success");
            response.put("absolutePath", destination.toAbsolutePath().toString());
            return response;
        } catch (Exception e) {
            response.put("status", "error");
            response.put("message", e.getMessage());
            return response;
        }
    }

    /**
     * QUERY EXECUTION ENDPOINT
     * Acts as the Coordinator. Receives SQL from React, packages it into a gRPC protobuf,
     * sends it to the Rust execution muscle, and returns the high-speed results.
     */
    @PostMapping("/api/query")
    public Map<String, Object> executeQuery(@RequestBody Map<String, Object> payload) {
        String sql = (String) payload.getOrDefault("sql", "");
        Number accuracyNumber = (Number) payload.getOrDefault("accuracy", 1.0f);
        String tableName = (String) payload.getOrDefault("tableName", "global_transactions");
        String filePath = (String) payload.getOrDefault("filePath", "data.csv");

        // Open a high-speed gRPC channel to the Rust server running on port 50051
        ManagedChannel channel = ManagedChannelBuilder.forAddress("localhost", 50051)
                .usePlaintext()
                .build();

        Map<String, Object> result = new HashMap<>();

        try {
            ApproximateQueryServiceGrpc.ApproximateQueryServiceBlockingStub stub =
                    ApproximateQueryServiceGrpc.newBlockingStub(channel);

            // Build the gRPC payload
            QueryRequest request = QueryRequest.newBuilder()
                    .setSqlQuery(sql)
                    .setAccuracyTarget(accuracyNumber.floatValue())
                    .setTableName(tableName)
                    .setFilePath(filePath)
                    .build();

            // Track execution time including network travel
            long startTime = System.currentTimeMillis();
            QueryResponse response = stub.executeQuery(request);
            long totalRoundTripMs = System.currentTimeMillis() - startTime;

            result.put("status", "success");
            result.put("calculatedSum", response.getResultData());
            result.put("rustExecutionTimeMs", response.getExecutionTimeMs());
            result.put("totalRoundTripMs", totalRoundTripMs);

        } catch (Exception e) {
            result.put("status", "error");
            result.put("message", "Rust Backend Error: " + e.getMessage());
        } finally {
            channel.shutdown(); // Always close the channel to prevent memory leaks!
        }
        return result;
    }
}