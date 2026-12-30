export const categories = ['All Projects', 'Bedrooms', 'Modular Kitchens', 'Living Spaces', 'Special Spaces'] as const;

export const projects = [
  { id: 'living', title: 'A softer way of living', category: 'Living Spaces', image: '/images/interior-living-room-01.jpg', alt: 'Interior living room design from the Pranaya Nanda portfolio' },
  { id: 'bedroom', title: 'The art of unwinding', category: 'Bedrooms', image: '/images/interior-bedroom-01.jpg', alt: 'Bedroom interior design from the Pranaya Nanda portfolio' },
  { id: 'kitchen', title: 'Gathered around warmth', category: 'Modular Kitchens', image: '/images/interior-kitchen-01.jpg', alt: 'Kitchen interior design from the Pranaya Nanda portfolio' },
  { id: 'nook', title: 'A quiet little escape', category: 'Special Spaces', image: '/images/interior-lounge-01.jpg', alt: 'Lounge interior design from the Pranaya Nanda portfolio' },
];

export function resolveCategory(category?: string) {
  const current = category === 'Kitchens' ? 'Modular Kitchens' : category === 'Living & Dining' ? 'Living Spaces' : category;
  return categories.find(item => item === current) ?? 'All Projects';
}

export function filterProjects(category: string) {
  const current = resolveCategory(category);
  return current === 'All Projects' ? projects : projects.filter(project => project.category === current);
}
