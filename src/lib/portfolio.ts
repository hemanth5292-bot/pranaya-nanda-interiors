import living from '../assets/living-room.asset.json';
import bedroom from '../assets/bedroom.asset.json';
import kitchen from '../assets/kitchen.asset.json';
import nook from '../assets/reading-nook.asset.json';

export const categories = ['All Projects', 'Bedrooms', 'Modular Kitchens', 'Living Spaces', 'Special Spaces'] as const;
export const projects = [
  { id: 'living', title: 'A softer way of living', category: 'Living Spaces', image: living.url, alt: 'Illustrative living room with an ivory sofa, walnut shelving and warm natural light' },
  { id: 'bedroom', title: 'The art of unwinding', category: 'Bedrooms', image: bedroom.url, alt: 'Illustrative bedroom with layered neutral linen and a walnut headboard' },
  { id: 'kitchen', title: 'Gathered around warmth', category: 'Modular Kitchens', image: kitchen.url, alt: 'Illustrative kitchen with walnut cabinetry and an ivory stone island' },
  { id: 'nook', title: 'A quiet little escape', category: 'Special Spaces', image: nook.url, alt: 'Illustrative reading nook with a cream armchair and walnut bookshelf' },
];
export function resolveCategory(category?: string) {
  const current = category === 'Kitchens' ? 'Modular Kitchens' : category === 'Living & Dining' ? 'Living Spaces' : category;
  return categories.find(item => item === current) ?? 'All Projects';
}
export function filterProjects(category: string) {
  const current = resolveCategory(category);
  return current === 'All Projects' ? projects : projects.filter(project => project.category === current);
}