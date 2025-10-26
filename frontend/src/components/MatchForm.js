import React, { useState } from 'react';
import { Form, Button, Row, Col, Alert } from 'react-bootstrap';

function MatchForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    gmatScore: '',
    greScore: '',
    gpa: '',
    workExperience: '',
    programType: 'MBA'
  });
  const [errors, setErrors] = useState({});
  const [useGRE, setUseGRE] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!useGRE && !formData.gmatScore) {
      newErrors.gmatScore = 'GMAT score is required';
    } else if (!useGRE && (formData.gmatScore < 200 || formData.gmatScore > 800)) {
      newErrors.gmatScore = 'GMAT score must be between 200 and 800';
    }

    if (useGRE && !formData.greScore) {
      newErrors.greScore = 'GRE score is required';
    } else if (useGRE && (formData.greScore < 260 || formData.greScore > 340)) {
      newErrors.greScore = 'GRE score must be between 260 and 340';
    }

    if (!formData.gpa) {
      newErrors.gpa = 'GPA is required';
    } else if (formData.gpa < 0 || formData.gpa > 4.0) {
      newErrors.gpa = 'GPA must be between 0.0 and 4.0';
    }

    if (formData.workExperience && formData.workExperience < 0) {
      newErrors.workExperience = 'Work experience cannot be negative';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const submitData = {
      gpa: parseFloat(formData.gpa),
      workExperience: parseInt(formData.workExperience) || 0,
      programType: formData.programType
    };

    if (useGRE) {
      submitData.greScore = parseInt(formData.greScore);
    } else {
      submitData.gmatScore = parseInt(formData.gmatScore);
    }

    onSubmit(submitData);
  };

  return (
    <div className="match-form-container">
      <h3 className="text-center mb-4">Find Your Perfect Match</h3>
      <Form onSubmit={handleSubmit}>
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Test Score Type</Form.Label>
              <div>
                <Form.Check
                  inline
                  type="radio"
                  label="GMAT"
                  checked={!useGRE}
                  onChange={() => {
                    setUseGRE(false);
                    setFormData(prev => ({ ...prev, greScore: '' }));
                  }}
                />
                <Form.Check
                  inline
                  type="radio"
                  label="GRE"
                  checked={useGRE}
                  onChange={() => {
                    setUseGRE(true);
                    setFormData(prev => ({ ...prev, gmatScore: '' }));
                  }}
                />
              </div>
            </Form.Group>

            {!useGRE ? (
              <Form.Group className="mb-3">
                <Form.Label>GMAT Score *</Form.Label>
                <Form.Control
                  type="number"
                  name="gmatScore"
                  value={formData.gmatScore}
                  onChange={handleChange}
                  placeholder="200-800"
                  min="200"
                  max="800"
                  isInvalid={!!errors.gmatScore}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.gmatScore}
                </Form.Control.Feedback>
              </Form.Group>
            ) : (
              <Form.Group className="mb-3">
                <Form.Label>GRE Score *</Form.Label>
                <Form.Control
                  type="number"
                  name="greScore"
                  value={formData.greScore}
                  onChange={handleChange}
                  placeholder="260-340"
                  min="260"
                  max="340"
                  isInvalid={!!errors.greScore}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.greScore}
                </Form.Control.Feedback>
              </Form.Group>
            )}
          </Col>

          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>GPA *</Form.Label>
              <Form.Control
                type="number"
                step="0.01"
                name="gpa"
                value={formData.gpa}
                onChange={handleChange}
                placeholder="0.0-4.0"
                min="0"
                max="4.0"
                isInvalid={!!errors.gpa}
              />
              <Form.Control.Feedback type="invalid">
                {errors.gpa}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Work Experience (years)</Form.Label>
              <Form.Control
                type="number"
                name="workExperience"
                value={formData.workExperience}
                onChange={handleChange}
                placeholder="0"
                min="0"
                isInvalid={!!errors.workExperience}
              />
              <Form.Control.Feedback type="invalid">
                {errors.workExperience}
              </Form.Control.Feedback>
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="mb-4">
          <Form.Label>Target Program *</Form.Label>
          <Form.Select
            name="programType"
            value={formData.programType}
            onChange={handleChange}
          >
            <option value="MBA">MBA</option>
            <option value="MS">MS</option>
            <option value="PhD">PhD</option>
            <option value="Undergraduate">Undergraduate</option>
            <option value="Other">Other</option>
          </Form.Select>
        </Form.Group>

        <div className="text-center">
          <Button 
            type="submit" 
            className="btn-primary-custom"
            disabled={loading}
          >
            {loading ? 'Finding Matches...' : 'Find My Matches'}
          </Button>
        </div>
      </Form>
    </div>
  );
}

export default MatchForm;