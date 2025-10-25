import { GoogleGenerativeAI } from '@google/generative-ai';

/**
 * Gemini AI Service
 * Handles AI-powered question generation using Google's Gemini API
 */
class GeminiService {
  constructor() {
    if (!process.env.GEMINI_API_KEY) {
      console.warn('⚠️  GEMINI_API_KEY not found in environment variables');
    }
    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-pro' });
  }

  /**
   * Generate an interview question based on topic and difficulty
   * @param {Object} params - Generation parameters
   * @returns {Object} Generated question with test cases
   */
  async generateQuestion({ topic, difficulty, context = '', numTestcases = 3 }) {
    try {
      const prompt = this.buildPrompt(topic, difficulty, context, numTestcases);
      
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Parse the AI response into structured question format
      const question = this.parseQuestionResponse(text, topic, difficulty);
      
      return question;
    } catch (error) {
      console.error('Gemini AI Error:', error);
      throw new Error(`Failed to generate question: ${error.message}`);
    }
  }

  /**
   * Build the prompt for Gemini AI
   */
  buildPrompt(topic, difficulty, context, numTestcases) {
    const difficultyDescriptions = {
      easy: 'suitable for beginners, basic concepts',
      medium: 'intermediate level, requires problem-solving skills',
      hard: 'advanced level, complex algorithms and data structures',
    };

    return `Generate a coding interview question with the following specifications:

Topic: ${topic}
Difficulty: ${difficulty} (${difficultyDescriptions[difficulty]})
${context ? `Additional Context: ${context}` : ''}

Please provide the response in the following JSON format:
{
  "title": "Question title (concise and clear)",
  "description": "Detailed problem description with examples and constraints",
  "testcases": [
    {
      "input": "Sample input",
      "output": "Expected output",
      "explanation": "Why this is the expected output"
    }
  ]
}

Requirements:
1. Create exactly ${numTestcases} test cases
2. Make the question realistic for a technical interview
3. Include clear input/output format
4. Add constraints and edge cases in the description
5. Ensure test cases cover different scenarios (basic, edge cases, etc.)
6. Make the difficulty appropriate for ${difficulty} level
7. The question should be related to ${topic}

Return ONLY the JSON object, no additional text.`;
  }

  /**
   * Parse AI response into structured question format
   */
  parseQuestionResponse(text, topic, difficulty) {
    try {
      // Remove markdown code blocks if present
      let cleanText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      
      // Parse JSON
      const parsed = JSON.parse(cleanText);
      
      // Validate and structure the response
      const question = {
        title: parsed.title || 'Generated Question',
        description: parsed.description || '',
        difficulty: difficulty,
        topic: topic,
        testcases: parsed.testcases || [],
        isAIGenerated: true,
        timeLimit: this.getTimeLimit(difficulty),
        memoryLimit: 256,
      };

      // Ensure test cases have required fields
      question.testcases = question.testcases.map(tc => ({
        input: tc.input || '',
        output: tc.output || '',
        explanation: tc.explanation || '',
        isHidden: false,
      }));

      return question;
    } catch (error) {
      console.error('Parse Error:', error);
      // Return a fallback question structure
      return this.getFallbackQuestion(topic, difficulty);
    }
  }

  /**
   * Get time limit based on difficulty
   */
  getTimeLimit(difficulty) {
    const timeLimits = {
      easy: 20,
      medium: 30,
      hard: 45,
    };
    return timeLimits[difficulty] || 30;
  }

  /**
   * Fallback question if AI generation fails
   */
  getFallbackQuestion(topic, difficulty) {
    return {
      title: `${topic} - ${difficulty} Problem`,
      description: `Write a solution for a ${difficulty} level problem related to ${topic}. Please implement the required functionality according to the given specifications.`,
      difficulty: difficulty,
      topic: topic,
      testcases: [
        {
          input: 'Sample input',
          output: 'Sample output',
          explanation: 'Basic test case',
          isHidden: false,
        },
      ],
      isAIGenerated: true,
      timeLimit: this.getTimeLimit(difficulty),
      memoryLimit: 256,
    };
  }

  /**
   * Generate multiple questions at once
   */
  async generateMultipleQuestions(params, count = 1) {
    const promises = Array(count)
      .fill(null)
      .map(() => this.generateQuestion(params));
    
    return await Promise.all(promises);
  }

  /**
   * Enhance an existing question with AI suggestions
   */
  async enhanceQuestion(question) {
    try {
      const prompt = `Given this interview question, suggest improvements and additional test cases:

Title: ${question.title}
Description: ${question.description}
Current Test Cases: ${question.testcases.length}

Please provide:
1. Improved description with clearer examples
2. 2-3 additional edge case test cases
3. Suggestions for constraints

Return in JSON format with "improvedDescription", "additionalTestCases", and "suggestions" fields.`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      return this.parseEnhancementResponse(text);
    } catch (error) {
      console.error('Enhancement Error:', error);
      return null;
    }
  }

  /**
   * Parse enhancement response
   */
  parseEnhancementResponse(text) {
    try {
      let cleanText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      return JSON.parse(cleanText);
    } catch (error) {
      return null;
    }
  }
}

// Export singleton instance
const geminiService = new GeminiService();
export default geminiService;
