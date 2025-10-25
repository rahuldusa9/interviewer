import React, { useState } from 'react';
import { Plus, Trash2, Save } from 'lucide-react';
import Card from '../shared/Card';
import Button from '../shared/Button';
import Input from '../shared/Input';
import Textarea from '../shared/Textarea';
import Select from '../shared/Select';
import Alert from '../shared/Alert';
import { createCustomQuestion } from '../../services/problemsApi';

/**
 * CustomQuestion Component
 * Form to create custom interview questions with multiple testcases
 */
const CustomQuestion = ({ onQuestionCreated, interviewId }) => {
  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    difficulty: '',
    topic: '',
    timeLimit: 30, // minutes
    memoryLimit: 256, // MB
  });

  // Testcases state (array of testcase objects)
  const [testcases, setTestcases] = useState([
    { input: '', output: '', explanation: '', isHidden: false },
  ]);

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
   * Handle form input changes
   */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    // Clear field error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  /**
   * Handle testcase input changes
   */
  const handleTestcaseChange = (index, field, value) => {
    const updatedTestcases = [...testcases];
    updatedTestcases[index][field] = value;
    setTestcases(updatedTestcases);
  };

  /**
   * Add a new testcase
   */
  const addTestcase = () => {
    setTestcases([
      ...testcases,
      { input: '', output: '', explanation: '', isHidden: false },
    ]);
  };

  /**
   * Remove a testcase by index
   */
  const removeTestcase = (index) => {
    if (testcases.length === 1) {
      setError('At least one testcase is required');
      return;
    }
    const updatedTestcases = testcases.filter((_, i) => i !== index);
    setTestcases(updatedTestcases);
  };

  /**
   * Toggle testcase visibility (hidden/visible)
   */
  const toggleTestcaseVisibility = (index) => {
    const updatedTestcases = [...testcases];
    updatedTestcases[index].isHidden = !updatedTestcases[index].isHidden;
    setTestcases(updatedTestcases);
  };

  /**
   * Validate form data
   */
  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!formData.difficulty) {
      newErrors.difficulty = 'Difficulty is required';
    }

    // Validate testcases
    const hasValidTestcase = testcases.some(tc => tc.input.trim() && tc.output.trim());
    if (!hasValidTestcase) {
      newErrors.testcases = 'At least one testcase with input and output is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validate form
    if (!validateForm()) {
      setError('Please fix the errors in the form');
      return;
    }

    try {
      setLoading(true);

      // Filter out empty testcases
      const validTestcases = testcases.filter(
        tc => tc.input.trim() && tc.output.trim()
      );

      // Prepare question data

      const questionData = {
        ...formData,
        testcases: validTestcases,
        interviewId,
      };

      // Submit to API
      const createdQuestion = await createCustomQuestion(questionData);

      setSuccess('Question created successfully!');
      
      // Callback to parent component
      if (onQuestionCreated) {
        onQuestionCreated(createdQuestion);
      }

      // Reset form
      resetForm();
    } catch (err) {
      setError(err.message || 'Failed to create question');
      console.error('Create question error:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Reset form to initial state
   */
  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      difficulty: '',
      topic: '',
      timeLimit: 30,
      memoryLimit: 256,
    });
    setTestcases([{ input: '', output: '', explanation: '', isHidden: false }]);
    setErrors({});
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

      <form onSubmit={handleSubmit}>
        {/* Basic Information */}
        <Card title="Question Details" className="mb-6">
          <Input
            label="Question Title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="e.g., Two Sum Problem"
            required
            error={errors.title}
          />

          <Textarea
            label="Question Description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Provide a detailed description of the problem..."
            rows={6}
            required
            error={errors.description}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Difficulty"
              name="difficulty"
              value={formData.difficulty}
              onChange={handleInputChange}
              options={difficultyOptions}
              required
              error={errors.difficulty}
            />

            <Input
              label="Topic/Category"
              name="topic"
              value={formData.topic}
              onChange={handleInputChange}
              placeholder="e.g., Arrays, Strings, Dynamic Programming"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Time Limit (minutes)"
              name="timeLimit"
              type="number"
              value={formData.timeLimit}
              onChange={handleInputChange}
              min="1"
              max="180"
            />

            <Input
              label="Memory Limit (MB)"
              name="memoryLimit"
              type="number"
              value={formData.memoryLimit}
              onChange={handleInputChange}
              min="64"
              max="1024"
            />
          </div>
        </Card>

        {/* Testcases */}
        <Card title="Test Cases" subtitle="Add multiple test cases to validate solutions" className="mb-6">
          {errors.testcases && (
            <Alert type="error" message={errors.testcases} className="mb-4" />
          )}

          {testcases.map((testcase, index) => (
            <div key={index} className="border rounded-lg p-4 mb-4 bg-gray-50">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Test Case {index + 1}
                </h3>
                <div className="flex items-center gap-2">
                  <label className="flex items-center text-sm text-gray-600">
                    <input
                      type="checkbox"
                      checked={testcase.isHidden}
                      onChange={() => toggleTestcaseVisibility(index)}
                      className="mr-2"
                    />
                    Hidden Test Case
                  </label>
                  {testcases.length > 1 && (
                    <Button
                      type="button"
                      variant="danger"
                      size="sm"
                      onClick={() => removeTestcase(index)}
                    >
                      <Trash2 size={16} className="mr-1" />
                      Remove
                    </Button>
                  )}
                </div>
              </div>

              <Textarea
                label="Input"
                name={`input-${index}`}
                value={testcase.input}
                onChange={(e) => handleTestcaseChange(index, 'input', e.target.value)}
                placeholder="Enter test case input..."
                rows={3}
              />

              <Textarea
                label="Expected Output"
                name={`output-${index}`}
                value={testcase.output}
                onChange={(e) => handleTestcaseChange(index, 'output', e.target.value)}
                placeholder="Enter expected output..."
                rows={3}
              />

              <Textarea
                label="Explanation (Optional)"
                name={`explanation-${index}`}
                value={testcase.explanation}
                onChange={(e) => handleTestcaseChange(index, 'explanation', e.target.value)}
                placeholder="Explain this test case..."
                rows={2}
              />
            </div>
          ))}

          <Button
            type="button"
            variant="outline"
            onClick={addTestcase}
            fullWidth
          >
            <Plus size={20} className="mr-2" />
            Add Another Test Case
          </Button>
        </Card>

        {/* Submit Button */}
        <div className="flex justify-end gap-4">
          <Button
            type="button"
            variant="secondary"
            onClick={resetForm}
            disabled={loading}
          >
            Reset
          </Button>
          <Button
            type="submit"
            variant="primary"
            disabled={loading}
          >
            {loading ? (
              'Creating...'
            ) : (
              <>
                <Save size={20} className="mr-2" />
                Create Question
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CustomQuestion;
