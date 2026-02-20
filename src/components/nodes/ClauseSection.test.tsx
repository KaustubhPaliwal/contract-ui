import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ClauseSection } from './ClauseSection';

describe('ClauseSection', () => {
  it('renders numeric label for top-level clauses', () => {
    render(
      <ClauseSection label="1">
        <span>Content</span>
      </ClauseSection>,
    );
    expect(screen.getByText('1.')).toBeInTheDocument();
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('renders alphabetical label in parentheses for sub-clauses', () => {
    render(
      <ClauseSection label="a">
        <span>Sub content</span>
      </ClauseSection>,
    );
    expect(screen.getByText('(a)')).toBeInTheDocument();
  });

  it('renders children without label when label is undefined', () => {
    render(
      <ClauseSection>
        <span>No label</span>
      </ClauseSection>,
    );
    expect(screen.getByText('No label')).toBeInTheDocument();
    expect(screen.queryByText(/\d/)).not.toBeInTheDocument();
  });

  it('applies margin-left for sub-clauses', () => {
    const { container } = render(
      <ClauseSection label="b">
        <span>Sub</span>
      </ClauseSection>,
    );
    const section = container.querySelector('section');
    expect(section?.className).toContain('ml-6');
  });
});
