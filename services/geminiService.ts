import { GoogleGenAI, Type, Schema } from "@google/genai";
import { StudySet } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const studySetSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    topic: { type: Type.STRING, description: "The main topic of the study set." },
    summary: { type: Type.STRING, description: "A concise 2-sentence summary of the topic." },
    difficulty: { type: Type.STRING, enum: ["Beginner", "Intermediate", "Advanced"] },
    flashcards: {
      type: Type.ARRAY,
      description: "A list of 8-12 high-quality flashcards.",
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING, description: "Unique ID for the card" },
          front: { type: Type.STRING, description: "The term, concept, or question on the front." },
          back: { type: Type.STRING, description: "The definition, explanation, or answer on the back." },
          category: { type: Type.STRING, description: "Sub-category tag for the card." }
        },
        required: ["id", "front", "back", "category"]
      }
    },
    quiz: {
      type: Type.ARRAY,
      description: "A list of 5 multiple-choice questions to test understanding.",
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING, description: "Unique ID for the question" },
          question: { type: Type.STRING, description: "The question text." },
          options: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "Array of 4 possible answers." 
          },
          correctAnswerIndex: { type: Type.INTEGER, description: "The index (0-3) of the correct answer." },
          explanation: { type: Type.STRING, description: "Why the correct answer is correct." }
        },
        required: ["id", "question", "options", "correctAnswerIndex", "explanation"]
      }
    }
  },
  required: ["topic", "summary", "difficulty", "flashcards", "quiz"]
};

export const generateStudySet = async (topic: string): Promise<StudySet> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a comprehensive study set for the topic: "${topic}". 
      The content should be educational, accurate, and structured for effective learning.
      Include 8 to 12 flashcards and 5 multiple choice questions.
      Ensure the difficulty is appropriate for a general audience unless the topic implies otherwise.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: studySetSchema,
        systemInstruction: "You are an expert tutor and educational content creator. Your goal is to help students revise efficienty. Create clear, concise, and high-value study materials.",
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as StudySet;
    }
    throw new Error("No content generated");
  } catch (error) {
    console.error("Gemini generation error:", error);
    throw error;
  }
};