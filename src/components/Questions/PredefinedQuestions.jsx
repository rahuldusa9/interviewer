import React, { useState, useEffect } from 'react';
import { Search, Filter, Eye, Plus, Check } from 'lucide-react';
import Card from '../shared/Card';
import Button from '../shared/Button';
import Input from '../shared/Input';
import Select from '../shared/Select';
import Badge from '../shared/Badge';
import Modal from '../shared/Modal';
import Loading from '../shared/Loading';
import Alert from '../shared/Alert';
import { getPredefinedQuestions } from '../../services/problemsApi';

/**
 * PredefinedQuestions Component
 * Browse and select questions from the existing question bank
 */
const PredefinedQuestions = ({ onQuestionsSelected, interviewId }) => {
  // State management
  const [questions, setQuestions] = useState([]);
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [selectedQuestions, setSelectedQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Filter state
  const [filters, setFilters] = useState({
    search: '',
    difficulty: '',
    topic: '',
  });

  // Modal state
  const [previewQuestion, setPreviewQuestion] = useState(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  // Difficulty options
  const difficultyOptions = [
    { value: '', label: 'All Difficulties' },
    { value: 'easy', label: 'Easy' },
    { value: 'medium', label: 'Medium' },
    { value: 'hard', label: 'Hard' },
  ];

  // Fetch questions on component mount
  useEffect(() => {
    fetchQuestions();
  }, []);

  // Apply filters when filter state changes
  useEffect(() => {
    applyFilters();
  }, [filters, questions]);

  /**
   * Fetch all predefined questions
   */
  const fetchQuestions = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getPredefinedQuestions();
      setQuestions(data);
      setFilteredQuestions(data);
    } catch (err) {
      setError(err.message || 'Failed to load questions');
      console.error('Fetch questions error:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Apply filters to questions
   */
  const applyFilters = () => {
    let filtered = [...questions];

    // Search filter
    if (filters.search.trim()) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(
        q =>
          q.title?.toLowerCase().includes(searchLower) ||
          q.description?.toLowerCase().includes(searchLower) ||
          q.topic?.toLowerCase().includes(searchLower)
      );
    }

    // Difficulty filter
    if (filters.difficulty) {
      filtered = filtered.filter(q => q.difficulty === filters.difficulty);
    }

    // Topic filter
    if (filters.topic.trim()) {
      const topicLower = filters.topic.toLowerCase();
      filtered = filtered.filter(q => q.topic?.toLowerCase().includes(topicLower));
    }

    setFilteredQuestions(filtered);
  };

  /**
   * Handle filter changes
   */
  const handleFilterChange = (name, value) => {
    setFilters(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  /**
   * Reset all filters
   */
  const resetFilters = () => {
    setFilters({
      search: '',
      difficulty: '',
      topic: '',
    });
  };

  /**
   * Toggle question selection
   */
  const toggleQuestionSelection = (question) => {
    const isSelected = selectedQuestions.some(q => q.id === question.id);
    
    if (isSelected) {
      setSelectedQuestions(selectedQuestions.filter(q => q.id !== question.id));
    } else {
      setSelectedQuestions([...selectedQuestions, question]);
    }
  };

  /**
   * Check if a question is selected
   */
  const isQuestionSelected = (questionId) => {
    return selectedQuestions.some(q => q.id === questionId);
  };

  /**
   * Preview a question
   */
  const handlePreview = (question) => {
    setPreviewQuestion(question);
    setShowPreviewModal(true);
  };

  /**
   * Add selected questions to session
   */
  const handleAddQuestions = () => {
    if (selectedQuestions.length === 0) {
      setError('Please select at least one question');
      return;
    }

    // Filter only questions with matching interviewId
    const filteredQuestions = selectedQuestions.filter(q => q.interviewId === interviewId);
    if (filteredQuestions.length === 0) {
      setError('No selected questions match this interview session.');
      return;
    }

    setSuccess(`Added ${filteredQuestions.length} question(s) to the session`);
    
    // Callback to parent component
    if (onQuestionsSelected) {
      onQuestionsSelected(filteredQuestions);
    }

    // Clear selection
    setSelectedQuestions([]);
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

  if (loading) {
    return <Loading message="Loading questions..." />;
  }

  return (
    <div>
      {/* Alert Messages */}
      {error && (
        <Alert type="error" message={error} onClose={() => setError('')} />
      )}
      {success && (
        <Alert type="success" message={success} onClose={() => setSuccess('')} />
      )}

      {/* Filters */}
      <Card className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={20} className="text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search questions..."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <Select
            name="difficulty"
            value={filters.difficulty}
            onChange={(e) => handleFilterChange('difficulty', e.target.value)}
            options={difficultyOptions}
            placeholder="Filter by difficulty"
          />

          <Input
            name="topic"
            value={filters.topic}
            onChange={(e) => handleFilterChange('topic', e.target.value)}
            placeholder="Filter by topic..."
          />
        </div>

        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-600">
            Showing {filteredQuestions.length} of {questions.length} questions
          </p>
          <Button variant="ghost" size="sm" onClick={resetFilters}>
            Reset Filters
          </Button>
        </div>
      </Card>

      {/* Selected Questions Summary */}
      {selectedQuestions.length > 0 && (
        <Card className="mb-6 bg-primary-50 border-primary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-gray-900">
                {selectedQuestions.length} question(s) selected
              </p>
              <p className="text-sm text-gray-600 mt-1">
                {selectedQuestions.map(q => q.title).join(', ')}
              </p>
            </div>
            <Button variant="primary" onClick={handleAddQuestions}>
              <Plus size={20} className="mr-2" />
              Add to Session
            </Button>
          </div>
        </Card>
      )}

      {/* Questions List */}
      {filteredQuestions.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <Search className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-600">No questions found matching your filters</p>
            <Button variant="ghost" size="sm" onClick={resetFilters} className="mt-4">
              Clear Filters
            </Button>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredQuestions.map((question) => (
            <Card key={question.id} padding="default" className={`transition-all ${
              isQuestionSelected(question.id) ? 'border-2 border-primary-500 bg-primary-50' : 'hover:shadow-lg'
            }`}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {question.title}
                    </h3>
                    <Badge variant={getDifficultyBadge(question.difficulty)}>
                      {question.difficulty}
                    </Badge>
                    {question.topic && (
                      <Badge variant="default">{question.topic}</Badge>
                    )}
                  </div>

                  <p className="text-gray-600 mb-3 line-clamp-2">
                    {question.description}
                  </p>

                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    {question.timeLimit && (
                      <span>⏱️ {question.timeLimit} min</span>
                    )}
                    {question.testcaseCount && (
                      <span>✅ {question.testcaseCount} test cases</span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2 ml-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePreview(question)}
                  >
                    <Eye size={16} className="mr-1" />
                    Preview
                  </Button>
                  <Button
                    variant={isQuestionSelected(question.id) ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => toggleQuestionSelection(question)}
                  >
                    {isQuestionSelected(question.id) ? (
                      <>
                        <Check size={16} className="mr-1" />
                        Selected
                      </>
                    ) : (
                      <>
                        <Plus size={16} className="mr-1" />
                        Select
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Preview Modal */}
      <Modal
        isOpen={showPreviewModal}
        onClose={() => setShowPreviewModal(false)}
        title="Question Preview"
        size="lg"
      >
        {previewQuestion && (
          <div>
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant={getDifficultyBadge(previewQuestion.difficulty)}>
                  {previewQuestion.difficulty}
                </Badge>
                {previewQuestion.topic && (
                  <Badge variant="default">{previewQuestion.topic}</Badge>
                )}
              </div>
              <h2 className="text-2xl font-bold text-gray-900">{previewQuestion.title}</h2>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-700 whitespace-pre-wrap">{previewQuestion.description}</p>
            </div>

            {previewQuestion.testcases && previewQuestion.testcases.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Sample Test Cases</h3>
                {previewQuestion.testcases.slice(0, 2).map((tc, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg mb-3">
                    <p className="font-medium text-gray-900 mb-2">Test Case {index + 1}</p>
                    <div className="mb-2">
                      <span className="font-medium text-gray-700">Input:</span>
                      <pre className="bg-white p-2 rounded mt-1 text-sm overflow-x-auto">{tc.input}</pre>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Output:</span>
                      <pre className="bg-white p-2 rounded mt-1 text-sm overflow-x-auto">{tc.output}</pre>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setShowPreviewModal(false)}>
                Close
              </Button>
              <Button 
                variant="primary" 
                onClick={() => {
                  toggleQuestionSelection(previewQuestion);
                  setShowPreviewModal(false);
                }}
              >
                {isQuestionSelected(previewQuestion.id) ? 'Deselect' : 'Select Question'}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default PredefinedQuestions;
