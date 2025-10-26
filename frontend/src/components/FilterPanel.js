import React from 'react';
import { ButtonGroup, Button } from 'react-bootstrap';

function FilterPanel({ activeFilter, onFilterChange, sortBy, onSortChange }) {
  const categories = ['All', 'Safety', 'Target', 'Reach'];
  const sortOptions = [
    { value: 'matchScore', label: 'Match Score' },
    { value: 'probability', label: 'Probability' },
    { value: 'ranking', label: 'Ranking' }
  ];

  return (
    <div className="filter-panel">
      <div className="mb-3">
        <h6 className="mb-2">Filter by Category:</h6>
        <ButtonGroup>
          {categories.map(category => (
            <Button
              key={category}
              variant={activeFilter === category ? 'primary' : 'outline-primary'}
              onClick={() => onFilterChange(category)}
              size="sm"
            >
              {category}
            </Button>
          ))}
        </ButtonGroup>
      </div>

      <div>
        <h6 className="mb-2">Sort by:</h6>
        <ButtonGroup>
          {sortOptions.map(option => (
            <Button
              key={option.value}
              variant={sortBy === option.value ? 'secondary' : 'outline-secondary'}
              onClick={() => onSortChange(option.value)}
              size="sm"
            >
              {option.label}
            </Button>
          ))}
        </ButtonGroup>
      </div>
    </div>
  );
}

export default FilterPanel;