import React, { useState } from 'react';
import { Container, Alert } from 'react-bootstrap';
import MatchForm from '../components/MatchForm';
import ResultsCard from '../components/ResultsCard';
import FilterPanel from '../components/FilterPanel';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../services/api';

function Home() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchParams, setSearchParams] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [sortBy, setSortBy] = useState('matchScore');

  const handleSearch = async (formData) => {
    setLoading(true);
    setError('');
    
    try {
      const response = await api.post('/matches', formData);
      setResults(response.data.matches);
      setSearchParams(response.data.searchParams);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch matches. Please try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredResults = results.filter(match => {
    if (activeFilter === 'All') return true;
    return match.category === activeFilter;
  });

  const sortedResults = [...filteredResults].sort((a, b) => {
    switch(sortBy) {
      case 'matchScore':
        return b.matchScore - a.matchScore;
      case 'probability':
        return b.admissionProbability - a.admissionProbability;
      case 'ranking':
        return a.university.ranking - b.university.ranking;
      default:
        return 0;
    }
  });

  return (
    <div>
      <div className="hero-section">
        <Container>
          <h1>Find Your Perfect University Match</h1>
          <p>AI-powered matching based on 400,000+ successful admits</p>
        </Container>
      </div>

      <Container>
        <MatchForm onSubmit={handleSearch} loading={loading} />

        {error && (
          <Alert variant="danger" dismissible onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        {loading && <LoadingSpinner message="Analyzing your profile and finding best matches..." />}

        {results.length > 0 && !loading && (
          <div className="results-container">
            <div className="results-header">
              <div>
                <h2>Your Matches</h2>
                <p className="text-muted">
                  Found {results.length} universities matching your profile
                  {searchParams && ` (GMAT: ${searchParams.gmatScore}, GPA: ${searchParams.gpa})`}
                </p>
              </div>
            </div>

            <FilterPanel
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              sortBy={sortBy}
              onSortChange={setSortBy}
            />

            {sortedResults.length === 0 ? (
              <Alert variant="info">
                No universities found for the selected filter.
              </Alert>
            ) : (
              sortedResults.map((match, index) => (
                <ResultsCard key={index} match={match} />
              ))
            )}
          </div>
        )}
      </Container>
    </div>
  );
}

export default Home;