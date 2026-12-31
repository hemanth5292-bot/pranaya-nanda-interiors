import { createFileRoute } from '@tanstack/react-router';
import { PortfolioPage } from '@/components/portfolio-page';

export const Route = createFileRoute('/about')({
  head: () => ({ meta: [{ title: 'The Studio | Pranaya Nanda Interiors' }, { name: 'description', content: 'Explore the design philosophy and studio of Pranaya Nanda Interiors.' }] }),
  component: () => <PortfolioPage page="about" />,
});
