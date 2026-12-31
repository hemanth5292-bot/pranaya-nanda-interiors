import { createFileRoute } from '@tanstack/react-router';
import { PortfolioPage } from '@/components/portfolio-page';

export const Route = createFileRoute('/approach')({
  head: () => ({ meta: [{ title: 'Our Approach | Pranaya Nanda Interiors' }, { name: 'description', content: 'Explore the design approach and creative process of Pranaya Nanda Interiors.' }] }),
  component: () => <PortfolioPage page="approach" />,
});
