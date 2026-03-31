# Use the absolute latest official Rust image
FROM rust:latest AS builder
WORKDIR /app

# THE FIX: Install the Protocol Buffers Compiler inside the container
RUN apt-get update && apt-get install -y protobuf-compiler

COPY . .
# Compile for high-performance release
RUN cargo build --release

FROM debian:bookworm-slim
WORKDIR /app
COPY --from=builder /app/target/release/executor /app/executor
# Expose gRPC port
EXPOSE 50051
CMD ["./executor"]