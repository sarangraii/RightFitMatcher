import React from 'react';
import { Card, Badge, Row, Col, ProgressBar } from 'react-bootstrap';

function ResultsCard({ match }) {
  const { university, matchScore, admissionProbability, category, strengths, weaknesses } = match;

  const getCategoryVariant = (cat) => {
    switch(cat) {
      case 'Safety': return 'success';
      case 'Target': return 'primary';
      case 'Reach': return 'danger';
      default: return 'secondary';
    }
  };

  return (
    <Card className="university-card mb-3">
      <Card.Body>
        <div className="university-header">
          <div>
            <h4 className="university-name">{university.name}</h4>
            <p className="university-location">
              📍 {university.location.city}, {university.location.state} • 
              Rank #{university.ranking}
            </p>
          </div>
          <Badge 
            bg={getCategoryVariant(category)} 
            className={`match-badge ${category.toLowerCase()}`}
          >
            {category}
          </Badge>
        </div>

        <Row className="university-stats">
          <Col md={3}>
            <div className="stat-item">
              <span className="stat-label">Match Score</span>
              <span className="stat-value">{matchScore}%</span>
            </div>
          </Col>
          <Col md={3}>
            <div className="stat-item">
              <span className="stat-label">Admission Probability</span>
              <span className="stat-value">{admissionProbability}%</span>
            </div>
          </Col>
          <Col md={3}>
            <div className="stat-item">
              <span className="stat-label">Avg GMAT</span>
              <span className="stat-value">{university.requirements.avgGMAT}</span>
            </div>
          </Col>
          <Col md={3}>
            <div className="stat-item">
              <span className="stat-label">Avg GPA</span>
              <span className="stat-value">{university.requirements.avgGPA}</span>
            </div>
          </Col>
        </Row>

        <div className="mt-3">
          <small className="stat-label">Admission Probability</small>
          <ProgressBar 
            now={admissionProbability} 
            variant={getCategoryVariant(category)}
            className="probability-bar"
          />
        </div>

        {strengths && strengths.length > 0 && (
          <div className="mt-3">
            <small className="stat-label">✅ Strengths:</small>
            <div className="mt-1">
              {strengths.map((strength, idx) => (
                <Badge key={idx} bg="success" className="me-2 mb-1">
                  {strength}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {weaknesses && weaknesses.length > 0 && (
          <div className="mt-2">
            <small className="stat-label">⚠️ Areas to Improve:</small>
            <div className="mt-1">
              {weaknesses.map((weakness, idx) => (
                <Badge key={idx} bg="warning" text="dark" className="me-2 mb-1">
                  {weakness}
                </Badge>
              ))}
            </div>
          </div>
        )}

        <div className="mt-3">
          <Row>
            <Col md={4}>
              <small className="stat-label">Acceptance Rate</small>
              <p className="mb-0">{university.stats.acceptanceRate}%</p>
            </Col>
            <Col md={4}>
              <small className="stat-label">Avg Salary</small>
              <p className="mb-0">${(university.stats.avgSalary / 1000).toFixed(0)}K</p>
            </Col>
            <Col md={4}>
              <small className="stat-label">Total Students</small>
              <p className="mb-0">{university.stats.totalStudents}</p>
            </Col>
          </Row>
        </div>

        {university.website && (
          <div className="mt-3">
            <a 
              href={university.website} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-sm btn-outline-primary"
            >
              Visit Website →
            </a>
          </div>
        )}
      </Card.Body>
    </Card>
  );
}

export default ResultsCard;