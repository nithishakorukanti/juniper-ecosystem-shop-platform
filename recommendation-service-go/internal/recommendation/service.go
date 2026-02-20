package recommendation

type ScoredProduct struct {
	ProductID string  `json:"productId"`
	Score     float64 `json:"score"`
	Reason    string  `json:"reason"`
}

func GetRecommendations(patientID string) []ScoredProduct {
	return []ScoredProduct{
		{ProductID: "p-101", Score: 0.93, Reason: "High adherence likelihood based on similar journeys"},
		{ProductID: "p-103", Score: 0.89, Reason: "Clinician touchpoint preference signal"},
	}
}
