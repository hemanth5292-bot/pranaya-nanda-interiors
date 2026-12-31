import { createFileRoute } from '@tanstack/react-router';
import { PortfolioPage } from '@/components/portfolio-page';

export const Route = createFileRoute('/contact')({
  head: () => ({ meta: [{ title: 'Contact | Pranaya Nanda Interiors' }, { name: 'description', content: 'Explore the design approach and creative process of Pranaya Nanda Interiors.' }] }),
  component: () => <PortfolioPage page="contact" />,
});
