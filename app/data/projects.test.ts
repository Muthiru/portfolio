import { describe, expect, it } from 'vitest';
import { projects } from './projects';

describe('projects data', () => {
  it('provides valid repository and demo URLs for every project', () => {
    expect(projects.length).toBeGreaterThan(0);

    for (const project of projects) {
      expect(() => new URL(project.repoUrl)).not.toThrow();
      expect(project.repoUrl).toContain('github.com/');
      const demoUrl = project.demoUrl;
      if (demoUrl) {
        expect(() => new URL(demoUrl)).not.toThrow();
      }
    }
  });

  it('includes E2E Apply with its live demo and screenshot', () => {
    const project = projects.find(item => item.name === 'E2E Apply');

    expect(project).toMatchObject({
      repoUrl: 'https://github.com/Muthiru/E2EApply',
      demoUrl: 'https://e2e-apply.vercel.app/',
      screenshot: '/e2eApply.png',
    });
  });
});
