import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';

import ChirpLogo from '../ChirpLogo';

describe('ChirpLogo Component', () => {
  it('renders the full variant correctly', () => {
    render(<ChirpLogo variant="full" />);
    const logo = screen.getByTestId('chirp-logo');
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute('aria-label', 'Chirp Logo');
  });

  it('renders the compact variant correctly', () => {
    render(<ChirpLogo variant="compact" />);
    const logo = screen.getByTestId('chirp-logo');
    expect(logo).toBeInTheDocument();
  });

  it('renders the icon variant correctly', () => {
    render(<ChirpLogo variant="icon" />);
    const logo = screen.getByTestId('chirp-logo');
    expect(logo).toBeInTheDocument();
  });

  it('applies custom className correctly', () => {
    const customClass = 'custom-logo-class';
    render(<ChirpLogo variant="full" className={customClass} />);
    const logo = screen.getByTestId('chirp-logo');
    expect(logo).toHaveClass(customClass);
  });

  it('has proper accessibility attributes', () => {
    render(<ChirpLogo variant="full" />);
    const logo = screen.getByTestId('chirp-logo');
    expect(logo).toHaveAttribute('role', 'img');
    expect(logo).toHaveAttribute('aria-label');
  });

  it('renders as SVG element', () => {
    render(<ChirpLogo variant="full" />);
    const svg = screen.getByTestId('chirp-logo');
    expect(svg.tagName).toBe('svg');
  });

  it('matches snapshot for full variant', () => {
    const { container } = render(<ChirpLogo variant="full" />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for compact variant', () => {
    const { container } = render(<ChirpLogo variant="compact" />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for icon variant', () => {
    const { container } = render(<ChirpLogo variant="icon" />);
    expect(container.firstChild).toMatchSnapshot();
  });
});
