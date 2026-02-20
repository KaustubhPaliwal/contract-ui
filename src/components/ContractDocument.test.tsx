import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ContractDocument } from './ContractDocument';

describe('ContractDocument', () => {
  it('renders the main heading', () => {
    render(<ContractDocument />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Service Agreement');
  });

  it('renders clause numbering correctly', () => {
    render(<ContractDocument />);
    expect(screen.getByText('1.')).toBeInTheDocument();
    expect(screen.getByText('2.')).toBeInTheDocument();
    expect(screen.getByText('(a)')).toBeInTheDocument();
    expect(screen.getByText('(b)')).toBeInTheDocument();
    expect(screen.getByText('3.')).toBeInTheDocument();
  });

  it('renders mention badges with correct values', () => {
    render(<ContractDocument />);
    const mentionButtons = screen.getAllByRole('button');
    const values = mentionButtons.map((b) => b.textContent);
    expect(values).toContain('Blackmoon');
    expect(values).toContain('James Inc');
    expect(values).toContain('1 year');
    expect(values).toContain('Auckland');
  });

  it('renders the PARTIES heading', () => {
    render(<ContractDocument />);
    expect(screen.getByText('PARTIES')).toBeInTheDocument();
  });

  it('renders h4 headings for clauses', () => {
    render(<ContractDocument />);
    const h4s = screen.getAllByRole('heading', { level: 4 });
    const h4Texts = h4s.map((h) => h.textContent);
    expect(h4Texts).toContain('Key Details.');
  });
});
