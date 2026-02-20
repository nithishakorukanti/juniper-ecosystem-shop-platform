FROM golang:1.22-alpine AS build
WORKDIR /app
COPY . .
RUN go build -o recommendation-service ./cmd/server

FROM alpine:3.20
WORKDIR /app
COPY --from=build /app/recommendation-service ./recommendation-service
EXPOSE 8085
CMD ["./recommendation-service"]
