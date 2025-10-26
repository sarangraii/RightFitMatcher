import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

function Dashboard() {
  const { user, updateProfile, isAuthenticated, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState({
    gmatScore: '',
    greScore: '',
    gpa: '',
    workExperience: '',
    targetProgram: 'MBA'
  });
  const [searchHistory, setSearchHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login');
    } else if (user?.profile) {
      setProfileData({
        gmatScore: user.profile.gmatScore || '',
        greScore: user.profile.greScore || '',
        gpa: user.profile.gpa || '',
        workExperience: user.profile.workExperience || '',
        targetProgram: user.profile.targetProgram || 'MBA'
      });
      fetchSearchHistory();
    }
  }, [user, isAuthenticated, authLoading, navigate]);

  const fetchSearchHistory = async () => {
    try {
      const response = await api.get('/matches/history');
      setSearchHistory(response.data.searches);
    } catch (err) {
      console.error('Failed to fetch search history:', err);
    }
  };

  const handleChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await updateProfile({ profile: profileData });
      setSuccess('Profile updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return <LoadingSpinner message="Loading your dashboard..." />;
  }

  return (
    <div className="dashboard-container">
      <Container>
        <h2 className="mb-4">My Dashboard</h2>

        {/* Profile Card */}
        <Card className="profile-card mb-4">
          <Card.Body>
            <div className="profile-header">
              <div className="profile-avatar">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div className="profile-info">
                <h3>{user?.name}</h3>
                <p>{user?.email}</p>
              </div>
            </div>

            {success && (
              <Alert variant="success" dismissible onClose={() => setSuccess('')}>
                {success}
              </Alert>
            )}

            {error && (
              <Alert variant="danger" dismissible onClose={() => setError('')}>
                {error}
              </Alert>
            )}

            <h5 className="mt-4 mb-3">Update Your Profile</h5>
            <Form onSubmit={handleSubmit}>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>GMAT Score</Form.Label>
                    <Form.Control
                      type="number"
                      name="gmatScore"
                      value={profileData.gmatScore}
                      onChange={handleChange}
                      placeholder="200-800"
                      min="200"
                      max="800"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>GRE Score</Form.Label>
                    <Form.Control
                      type="number"
                      name="greScore"
                      value={profileData.greScore}
                      onChange={handleChange}
                      placeholder="260-340"
                      min="260"
                      max="340"
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>GPA</Form.Label>
                    <Form.Control
                      type="number"
                      step="0.01"
                      name="gpa"
                      value={profileData.gpa}
                      onChange={handleChange}
                      placeholder="0.0-4.0"
                      min="0"
                      max="4.0"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Work Experience (years)</Form.Label>
                    <Form.Control
                      type="number"
                      name="workExperience"
                      value={profileData.workExperience}
                      onChange={handleChange}
                      placeholder="0"
                      min="0"
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label>Target Program</Form.Label>
                <Form.Select
                  name="targetProgram"
                  value={profileData.targetProgram}
                  onChange={handleChange}
                >
                  <option value="MBA">MBA</option>
                  <option value="MS">MS</option>
                  <option value="PhD">PhD</option>
                  <option value="Undergraduate">Undergraduate</option>
                  <option value="Other">Other</option>
                </Form.Select>
              </Form.Group>

              <Button 
                type="submit" 
                className="btn-primary-custom"
                disabled={loading}
              >
                {loading ? 'Updating...' : 'Update Profile'}
              </Button>
            </Form>
          </Card.Body>
        </Card>

        {/* Search History */}
        <Card>
          <Card.Body>
            <h5 className="mb-3">Search History</h5>
            {searchHistory.length === 0 ? (
              <p className="text-muted">No search history yet. Start finding your matches!</p>
            ) : (
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>GMAT/GRE</th>
                      <th>GPA</th>
                      <th>Experience</th>
                      <th>Program</th>
                      <th>Matches</th>
                    </tr>
                  </thead>
                  <tbody>
                    {searchHistory.map((search, idx) => (
                      <tr key={idx}>
                        <td>{new Date(search.timestamp).toLocaleDateString()}</td>
                        <td>{search.searchParams.gmatScore || search.searchParams.greScore || 'N/A'}</td>
                        <td>{search.searchParams.gpa}</td>
                        <td>{search.searchParams.workExperience} yrs</td>
                        <td>{search.searchParams.programType}</td>
                        <td>{search.results.length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
}

export default Dashboard;