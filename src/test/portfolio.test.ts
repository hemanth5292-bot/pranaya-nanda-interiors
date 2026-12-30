import { describe, expect, it } from 'vitest';
import { categories, filterProjects, projects, resolveCategory } from '@/lib/portfolio';
describe('Portfolio categories', () => {
  it('shows the full collection for All Projects', () => {
    expect(filterProjects('All Projects')).toEqual(projects);
  });
  it('keeps old kitchen collection links working', () => {
    expect(resolveCategory('Kitchens')).toBe('Modular Kitchens');
    expect(filterProjects('Kitchens')).toEqual(filterProjects('Modular Kitchens'));
  });
  it('keeps old living collection links working', () => {
    expect(resolveCategory('Living & Dining')).toBe('Living Spaces');
    expect(filterProjects('Living & Dining')).toEqual(filterProjects('Living Spaces'));
  });
  it('falls back safely for unknown collection links', () => {
    expect(resolveCategory('unknown')).toBe('All Projects');
  });
  for (const category of categories.slice(1)) {
    it(`shows only ${category}`, () => {
      const filtered = filterProjects(category);
      expect(filtered).toHaveLength(1);
      expect(filtered.every(project => project.category === category)).toBe(true);
    });
  }
});