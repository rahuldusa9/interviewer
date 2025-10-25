import React from 'react';
import { Trash2, Eye, Edit } from 'lucide-react';
import Card from '../shared/Card';
import Button from '../shared/Button';
import Badge from '../shared/Badge';

/**
 * SessionQuestions Component
 * Display and manage questions in the current session
 */
const SessionQuestions = ({ questions, onRemove, onEdit }) => {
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

  if (questions.length === 0) {
    return (
      <Card>
        <div className="text-center py-12">
          <p className="text-gray-600 mb-2">No questions added yet</p>
          <p className="text-sm text-gray-500">
            Use the tabs above to add questions to your session
          </p>
        </div>
      </Card>
    );
  }

  return (
    <div>
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-gray-900">
          Session Questions ({questions.length})
        </h3>
        <p className="text-gray-600 mt-1">
          Review and manage the questions in this interview session
        </p>
      </div>

      <div className="space-y-4">
        {questions.map((question, index) => (
          <Card key={index} padding="default" className="hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-sm font-bold text-gray-500">#{index + 1}</span>
                  <h4 className="text-lg font-semibold text-gray-900">
                    {question.title}
                  </h4>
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
                  {question.testcases && (
                    <span>✅ {question.testcases.length} test cases</span>
                  )}
                  {question.memoryLimit && (
                    <span>💾 {question.memoryLimit} MB</span>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-2 ml-4">
                {onEdit && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onEdit(index)}
                  >
                    <Edit size={16} className="mr-1" />
                    Edit
                  </Button>
                )}
                {onRemove && (
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => onRemove(index)}
                  >
                    <Trash2 size={16} className="mr-1" />
                    Remove
                  </Button>
                )}
              </div>
            </div>

            {/* Test Cases Preview */}
            {question.testcases && question.testcases.length > 0 && (
              <details className="mt-4">
                <summary className="cursor-pointer text-sm font-medium text-gray-700 hover:text-primary-600">
                  View Test Cases ({question.testcases.length})
                </summary>
                <div className="mt-3 space-y-2">
                  {question.testcases.slice(0, 2).map((tc, tcIndex) => (
                    <div key={tcIndex} className="bg-gray-50 p-3 rounded text-sm">
                      <p className="font-medium text-gray-700 mb-1">Test Case {tcIndex + 1}</p>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <span className="text-xs text-gray-600">Input:</span>
                          <pre className="bg-white p-1 rounded text-xs overflow-x-auto mt-1">
                            {tc.input}
                          </pre>
                        </div>
                        <div>
                          <span className="text-xs text-gray-600">Output:</span>
                          <pre className="bg-white p-1 rounded text-xs overflow-x-auto mt-1">
                            {tc.output}
                          </pre>
                        </div>
                      </div>
                    </div>
                  ))}
                  {question.testcases.length > 2 && (
                    <p className="text-xs text-gray-500 italic">
                      ... and {question.testcases.length - 2} more test case(s)
                    </p>
                  )}
                </div>
              </details>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SessionQuestions;
