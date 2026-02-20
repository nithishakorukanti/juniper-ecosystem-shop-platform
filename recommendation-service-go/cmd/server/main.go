package main

import (
	"encoding/json"
	"log"
	"net/http"

	rec "juniper-ecosystem-shop-platform/recommendation-service-go/internal/recommendation"
)

func main() {
	http.HandleFunc("/health", func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(map[string]string{"status": "ok"})
	})

	http.HandleFunc("/recommendations", func(w http.ResponseWriter, r *http.Request) {
		patientID := r.URL.Query().Get("patientId")
		if patientID == "" {
			patientID = "patient-uk-001"
		}
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(rec.GetRecommendations(patientID))
	})

	log.Println("recommendation service listening on :8085")
	log.Fatal(http.ListenAndServe(":8085", nil))
}
