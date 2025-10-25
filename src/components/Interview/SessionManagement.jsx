import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, UserPlus, Check, Save } from 'lucide-react';
import Card from '../shared/Card';
import Button from '../shared/Button';
import Input from '../shared/Input';
import Loading from '../shared/Loading';
import Alert from '../shared/Alert';
import Badge from '../shared/Badge';
import { getSessionById, assignInterviewees, finalizeSession } from '../../services/sessionsApi';
import { getAllInterviewees } from '../../services/analyticsApi';

/**
 * SessionManagement Component
 * Assign interviewees to a session and finalize it
 */
const SessionManagement = () => {
  const { sessionId } = useParams();
  const navigate = useNavigate();

  // State
  const [session, setSession] = useState(null);
  const [interviewees, setInterviewees] = useState([]);
  const [selectedInterviewees, setSelectedInterviewees] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch session and interviewees on mount
  useEffect(() => {
    fetchData();
  }, [sessionId]);

  /**
   * Fetch session details and available interviewees
   */
  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');

      const [sessionData, intervieweesData] = await Promise.all([
        getSessionById(sessionId),
        getAllInterviewees(),
      ]);

      setSession(sessionData);
      setInterviewees(intervieweesData);
      
      // Pre-select already assigned interviewees
      if (sessionData.assignedInterviewees) {
        setSelectedInterviewees(sessionData.assignedInterviewees.map(i => i.id));
      }
    } catch (err) {
      setError(err.message || 'Failed to load data');
      console.error('Fetch data error:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Toggle interviewee selection
   */
  const toggleIntervieweeSelection = (intervieweeId) => {
    if (selectedInterviewees.includes(intervieweeId)) {
      setSelectedInterviewees(selectedInterviewees.filter(id => id !== intervieweeId));
    } else {
      setSelectedInterviewees([...selectedInterviewees, intervieweeId]);
    }
  };

  /**
   * Filter interviewees based on search
   */
  const filteredInterviewees = interviewees.filter(interviewee =>
    interviewee.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    interviewee.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  /**
   * Assign selected interviewees to session
   */
  const handleAssign = async () => {
    if (selectedInterviewees.length === 0) {
      setError('Please select at least one interviewee');
      return;
    }

    try {
      setSaving(true);
      setError('');

      await assignInterviewees(sessionId, selectedInterviewees);
      setSuccess('Interviewees assigned successfully!');
    } catch (err) {
      setError(err.message || 'Failed to assign interviewees');
      console.error('Assign error:', err);
    } finally {
      setSaving(false);
    }
  };

  /**
   * Finalize session and make it ready
   */
  const handleFinalize = async () => {
    if (selectedInterviewees.length === 0) {
      setError('Please assign at least one interviewee before finalizing');
      return;
    }

    try {
      setSaving(true);
      setError('');

      // Assign interviewees first if not done
      await assignInterviewees(sessionId, selectedInterviewees);
      
      // Finalize session
      await finalizeSession(sessionId);
      
      setSuccess('Session finalized successfully!');
      
      // Navigate back to dashboard
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (err) {
      setError(err.message || 'Failed to finalize session');
      console.error('Finalize error:', err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loading fullScreen message="Loading session..." />;
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Alert type="error" message="Session not found" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/dashboard')}
            className="mb-4"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Dashboard
          </Button>
          
          <h1 className="text-3xl font-bold text-gray-900">Assign Interviewees</h1>
          <p className="mt-2 text-gray-600">
            Select candidates for this interview session
          </p>
        </div>

        {/* Alert Messages */}
        {error && (
          <Alert type="error" message={error} onClose={() => setError('')} />
        )}
        {success && (
          <Alert type="success" message={success} onClose={() => setSuccess('')} />
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Session Details */}
          <div className="lg:col-span-1">
            <Card title="Session Details" padding="default" className="sticky top-8">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {session.title}
                  </h3>
                  {session.description && (
                    <p className="text-sm text-gray-600">{session.description}</p>
                  )}
                </div>

                <div className="border-t pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Questions:</span>
                    <span className="font-semibold text-gray-900">
                      {session.questionCount || 0}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge variant="warning">{session.status || 'Pending'}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Selected:</span>
                    <span className="font-semibold text-primary-600">
                      {selectedInterviewees.length} interviewee(s)
                    </span>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <Button
                    variant="secondary"
                    fullWidth
                    onClick={handleAssign}
                    disabled={saving || selectedInterviewees.length === 0}
                    className="mb-2"
                  >
                    <Save size={20} className="mr-2" />
                    {saving ? 'Saving...' : 'Save Assignment'}
                  </Button>
                  <Button
                    variant="primary"
                    fullWidth
                    onClick={handleFinalize}
                    disabled={saving || selectedInterviewees.length === 0}
                  >
                    <Check size={20} className="mr-2" />
                    {saving ? 'Finalizing...' : 'Finalize Session'}
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Interviewees List */}
          <div className="lg:col-span-2">
            <Card padding="default">
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Available Interviewees
                </h2>
                
                {/* Search */}
                <Input
                  placeholder="Search by name or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {filteredInterviewees.length === 0 ? (
                <div className="text-center py-12">
                  <UserPlus className="mx-auto text-gray-400 mb-4" size={48} />
                  <p className="text-gray-600">No interviewees found</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredInterviewees.map((interviewee) => {
                    const isSelected = selectedInterviewees.includes(interviewee.id);
                    
                    return (
                      <div
                        key={interviewee.id}
                        onClick={() => toggleIntervieweeSelection(interviewee.id)}
                        className={`
                          p-4 border-2 rounded-lg cursor-pointer transition-all
                          ${isSelected
                            ? 'border-primary-500 bg-primary-50'
                            : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
                          }
                        `}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className={`
                              w-10 h-10 rounded-full flex items-center justify-center font-semibold text-white mr-4
                              ${isSelected ? 'bg-primary-600' : 'bg-gray-400'}
                            `}>
                              {isSelected ? (
                                <Check size={20} />
                              ) : (
                                interviewee.name?.charAt(0).toUpperCase() || '?'
                              )}
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">
                                {interviewee.name || 'Unknown'}
                              </h4>
                              <p className="text-sm text-gray-600">{interviewee.email}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            {interviewee.completedInterviews !== undefined && (
                              <div className="text-right">
                                <p className="text-xs text-gray-500">Completed</p>
                                <p className="text-sm font-semibold text-gray-900">
                                  {interviewee.completedInterviews}
                                </p>
                              </div>
                            )}
                            {interviewee.averageScore !== undefined && (
                              <div className="text-right">
                                <p className="text-xs text-gray-500">Avg Score</p>
                                <p className="text-sm font-semibold text-gray-900">
                                  {interviewee.averageScore.toFixed(1)}%
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SessionManagement;
