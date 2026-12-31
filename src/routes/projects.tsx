import { createFileRoute } from '@tanstack/react-router';
import { PortfolioPage } from '@/components/portfolio-page';

export const Route = createFileRoute('/projects')({
  head: () => ({ meta: [{ title: 'Projects | Pranaya Nanda Interiors' }, { name: 'description', content: 'Explore the interior design project collection of Pranaya Nanda Interiors.' }] }),
  component: () => <PortfolioPage page="projects" />,
});
