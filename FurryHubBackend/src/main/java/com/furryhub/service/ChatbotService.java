package com.furryhub.service;

import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ChatbotService {
    private final Map<String, String> responses;

    public ChatbotService() {
        responses = new HashMap<>();
        initializeResponses();
    }

    private void initializeResponses() {
        responses.put("grooming", "Regular grooming is essential for your pet's health! For dogs, bathing every 4-6 weeks is usually sufficient unless they get very dirty. Cats typically groom themselves but may need occasional baths. Always use pet-specific shampoo!");
        responses.put("feeding", "A balanced diet is crucial for your pet's health. Feed high-quality pet food appropriate for their age and size. Dogs typically eat twice daily, while cats prefer smaller, frequent meals. Always provide fresh water!");
        responses.put("training", "Consistent, positive reinforcement training works best! Start with basic commands like sit, stay, and come. Keep training sessions short (10-15 minutes) and always reward good behavior. Patience is key!");
        responses.put("health", "Regular vet checkups are important! Schedule annual wellness exams, keep vaccinations up to date, and watch for changes in eating, drinking, or behavior. Don't hesitate to contact a vet if you notice anything unusual.");
        responses.put("exercise", "Regular exercise keeps pets healthy and happy! Dogs need daily walks and playtime. The amount varies by breed and age. Cats enjoy interactive toys and climbing. Always match activity level to your pet's capabilities.");
        responses.put("default", "Thank you for your question! I'm here to help with pet care advice. You can ask me about grooming, feeding, training, health, or exercise for your pets. How can I assist you today?");
    }

    public String getResponse(String message) {
        String lowerMessage = message.toLowerCase();

        List<String> groomingKeywords = Arrays.asList("grooming", "bath", "clean", "shampoo");
        List<String> feedingKeywords = Arrays.asList("feeding", "food", "diet", "eat", "nutrition");
        List<String> trainingKeywords = Arrays.asList("training", "behavior", "obedience", "command");
        List<String> healthKeywords = Arrays.asList("health", "vet", "medical", "sick", "checkup");
        List<String> exerciseKeywords = Arrays.asList("exercise", "play", "activity", "walk", "run");

        if (containsAny(lowerMessage, groomingKeywords)) {
            return responses.get("grooming");
        } else if (containsAny(lowerMessage, feedingKeywords)) {
            return responses.get("feeding");
        } else if (containsAny(lowerMessage, trainingKeywords)) {
            return responses.get("training");
        } else if (containsAny(lowerMessage, healthKeywords)) {
            return responses.get("health");
        } else if (containsAny(lowerMessage, exerciseKeywords)) {
            return responses.get("exercise");
        } else {
            return responses.get("default");
        }
    }

    private boolean containsAny(String message, List<String> keywords) {
        return keywords.stream().anyMatch(message::contains);
    }
}
