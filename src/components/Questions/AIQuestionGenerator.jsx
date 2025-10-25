import React, { useState } from 'react';
import { Sparkles, RefreshCw, Save, Edit } from 'lucide-react';
import Card from '../shared/Card';
import Button from '../shared/Button';
import Input from '../shared/Input';
import Textarea from '../shared/Textarea';
import Select from '../shared/Select';
import Badge from '../shared/Badge';
import Loading from '../shared/Loading';
import Alert from '../shared/Alert';
import { generateAIQuestion } from '../../services/problemsApi';

/**
 * AIQuestionGenerator Component
 * Generate interview questions using AI based on topic and difficulty
 */
const AIQuestionGenerator = ({ onQuestionGenerated, interviewId }) => {
  // Form state for AI generation
  const [aiParams, setAiParams] = useState({
    topic: '',
    difficulty: '',
    context: '',
    numTestcases: 3,
  });

  // Generated question state
  const [generatedQuestion, setGeneratedQuestion] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  // UI state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [errors, setErrors] = useState({});

  // Difficulty options
  const difficultyOptions = [
    { value: 'easy', label: 'Easy' },
    { value: 'medium', label: 'Medium' },
    { value: 'hard', label: 'Hard' },
  ];

  /**
   * Handle input changes for AI parameters
   */
  const handleParamChange = (e) => {
    const { name, value } = e.target;
    setAiParams(prev => ({
      ...prev,
      [name]: value,
    }));
    // Clear field error
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  /**
   * Handle changes to generated question (when editing)
   */
  const handleQuestionChange = (field, value) => {
    setGeneratedQuestion(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  /**
   * Handle testcase changes
   */
  const handleTestcaseChange = (index, field, value) => {
    const updatedTestcases = [...generatedQuestion.testcases];
    updatedTestcases[index][field] = value;
    setGeneratedQuestion(prev => ({
      ...prev,
      testcases: updatedTestcases,
    }));
  };

  /**
   * Validate AI parameters
   */
  const validateParams = () => {
    const newErrors = {};

    if (!aiParams.topic.trim()) {
      newErrors.topic = 'Topic is required';
    }

    if (!aiParams.difficulty) {
      newErrors.difficulty = 'Difficulty is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Generate question using AI
   */
  const handleGenerate = async () => {
    setError('');
    setSuccess('');

    // Validate parameters
    if (!validateParams()) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      
      // Call AI generation API
      const question = await generateAIQuestion(aiParams);
      
      setGeneratedQuestion(question);
      setSuccess('Question generated successfully! You can review and edit before saving.');
      setIsEditing(false);
    } catch (err) {
      setError(err.message || 'Failed to generate question');
      console.error('AI generation error:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Regenerate question with same parameters
   */
  const handleRegenerate = async () => {
    setGeneratedQuestion(null);
    await handleGenerate();
  };

  /**
   * Save the generated/edited question
   */
  const handleSave = () => {
    if (!generatedQuestion) {
      setError('No question to save');
      return;
    }

    // Attach interviewId before saving
    const questionWithInterviewId = {
      ...generatedQuestion,
      interviewId,
    };

    setSuccess('Question saved to session!');
    
    // Callback to parent component
    if (onQuestionGenerated) {
      onQuestionGenerated(questionWithInterviewId);
    }

    // Reset form
    resetForm();
  };

  /**
   * Reset form to initial state
   */
  const resetForm = () => {
    setAiParams({
      topic: '',
      difficulty: '',
      context: '',
      numTestcases: 3,
    });
    setGeneratedQuestion(null);
    setIsEditing(false);
    setErrors({});
  };

  /**
   * Get badge variant for difficulty
   */
  const getDifficultyBadge = (difficulty) => {
    const config = {
      easy: 'success',
      medium: 'warning',
      hard: 'danger',
    };
    return config[difficulty?.toLowerCase()] || 'default';
  };

  return (
    <div>
      {/* Alert Messages */}
      {error && (
        <Alert type="error" message={error} onClose={() => setError('')} />
      )}
      {success && (
        <Alert type="success" message={success} onClose={() => setSuccess('')} />
      )}

      {/* AI Generation Parameters */}
      <Card title="AI Question Generator" subtitle="Generate custom questions using AI" className="mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Topic"
            name="topic"
            value={aiParams.topic}
            onChange={handleParamChange}
            placeholder="e.g., Binary Trees, Dynamic Programming"
            required
            error={errors.topic}
            disabled={loading}
          />

          <Select
            label="Difficulty"
            name="difficulty"
            value={aiParams.difficulty}
            onChange={handleParamChange}
            options={difficultyOptions}
            required
            error={errors.difficulty}
            disabled={loading}
          />
        </div>

        <Textarea
          label="Additional Context (Optional)"
          name="context"
          value={aiParams.context}
          onChange={handleParamChange}
          placeholder="Provide any specific requirements or context for the question..."
          rows={3}
          disabled={loading}
        />

        <Input
          label="Number of Test Cases"
          name="numTestcases"
          type="number"
          value={aiParams.numTestcases}
          onChange={handleParamChange}
          min="1"
          max="10"
          disabled={loading}
        />

        <div className="flex gap-3">
          <Button
            variant="primary"
            onClick={handleGenerate}
            disabled={loading}
            fullWidth
          >
            {loading ? (
              'Generating...'
            ) : (
              <>
                <Sparkles size={20} className="mr-2" />
                Generate Question
              </>
            )}
          </Button>

          {generatedQuestion && (
            <Button
              variant="outline"
              onClick={handleRegenerate}
              disabled={loading}
            >
              <RefreshCw size={20} className="mr-2" />
              Regenerate
            </Button>
          )}
        </div>
      </Card>

      {/* Loading State */}
      {loading && (
        <Card>
          <Loading message="AI is generating your question..." />
        </Card>
      )}

      {/* Generated Question Preview */}
      {generatedQuestion && !loading && (
        <Card title="Generated Question" className="mb-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Badge variant={getDifficultyBadge(generatedQuestion.difficulty)}>
                {generatedQuestion.difficulty}
              </Badge>
              {generatedQuestion.topic && (
                <Badge variant="default">{generatedQuestion.topic}</Badge>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsEditing(!isEditing)}
            >
              <Edit size={16} className="mr-1" />
              {isEditing ? 'Cancel Edit' : 'Edit'}
            </Button>
          </div>

          {/* Question Title */}
          {isEditing ? (
            <Input
              label="Title"
              value={generatedQuestion.title}
              onChange={(e) => handleQuestionChange('title', e.target.value)}
            />
          ) : (
            <div className="mb-4">
              <h3 className="text-xl font-bold text-gray-900">{generatedQuestion.title}</h3>
            </div>
          )}

          {/* Question Description */}
          {isEditing ? (
            <Textarea
              label="Description"
              value={generatedQuestion.description}
              onChange={(e) => handleQuestionChange('description', e.target.value)}
              rows={6}
            />
          ) : (
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-gray-700 mb-2">Description</h4>
              <p className="text-gray-700 whitespace-pre-wrap bg-gray-50 p-4 rounded-lg">
                {generatedQuestion.description}
              </p>
            </div>
          )}

          {/* Test Cases */}
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-3">Test Cases</h4>
            {generatedQuestion.testcases?.map((testcase, index) => (
              <div key={index} className="bg-gray-50 p-4 rounded-lg mb-3 border">
                <p className="font-medium text-gray-900 mb-2">Test Case {index + 1}</p>
                
                {isEditing ? (
                  <>
                    <Textarea
                      label="Input"
                      value={testcase.input}
                      onChange={(e) => handleTestcaseChange(index, 'input', e.target.value)}
                      rows={2}
                    />
                    <Textarea
                      label="Output"
                      value={testcase.output}
                      onChange={(e) => handleTestcaseChange(index, 'output', e.target.value)}
                      rows={2}
                    />
                  </>
                ) : (
                  <>
                    <div className="mb-2">
                      <span className="font-medium text-gray-700">Input:</span>
                      <pre className="bg-white p-2 rounded mt-1 text-sm overflow-x-auto">
                        {testcase.input}
                      </pre>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Output:</span>
                      <pre className="bg-white p-2 rounded mt-1 text-sm overflow-x-auto">
                        {testcase.output}
                      </pre>
                    </div>
                  </>
                )}
                
                {testcase.explanation && !isEditing && (
                  <div className="mt-2">
                    <span className="font-medium text-gray-700">Explanation:</span>
                    <p className="text-gray-600 mt-1">{testcase.explanation}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3">
            <Button
              variant="secondary"
              onClick={resetForm}
            >
              Discard
            </Button>
            <Button
              variant="primary"
              onClick={handleSave}
            >
              <Save size={20} className="mr-2" />
              Save to Session
            </Button>
          </div>
        </Card>
      )}

      {/* Help Text */}
      {!generatedQuestion && !loading && (
        <Card padding="default" className="bg-blue-50 border-blue-200">
          <div className="flex items-start">
            <Sparkles className="text-blue-600 mr-3 flex-shrink-0 mt-1" size={20} />
            <div>
              <h4 className="font-semibold text-blue-900 mb-2">How it works</h4>
              <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
                <li>Enter a topic or concept you want to test</li>
                <li>Select the difficulty level</li>
                <li>Optionally provide additional context</li>
                <li>AI will generate a complete question with test cases</li>
                <li>Review, edit if needed, and save to your session</li>
              </ul>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default AIQuestionGenerator;
