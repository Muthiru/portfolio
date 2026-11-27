import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Hero from './Hero';

describe('Hero', () => {
  it('introduces Daniel as a full stack developer', () => {
    render(<Hero />);

    expect(screen.getByRole('heading', { name: 'Daniel Njama' })).toBeInTheDocument();
    expect(screen.getByText('Full Stack Developer')).toBeInTheDocument();
    expect(screen.getByText(/full-stack web applications, SaaS products/)).toBeInTheDocument();
  });

  it('links visitors to work and contact sections', () => {
    render(<Hero />);

    expect(screen.getByRole('link', { name: 'Explore my work' })).toHaveAttribute('href', '#work');
    expect(screen.getByRole('link', { name: 'Get in touch' })).toHaveAttribute('href', '#contact');
  });
});
