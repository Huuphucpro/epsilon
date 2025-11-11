import ServicesView from 'src/sections/services/view/services-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Dịch vụ | Epsilon Technology Solutions',
  description:
    'Giải pháp công nghệ toàn diện: Web Development, Mobile Apps, Cloud Solutions, AI/ML và tư vấn công nghệ chuyên nghiệp.',
  keywords:
    'epsilon services, web development, mobile app, cloud solutions, AI ML, technology consulting, vietnam',
  openGraph: {
    title: 'Dịch vụ | Epsilon Technology Solutions',
    description: 'Giải pháp công nghệ toàn diện từ Epsilon Technology Solutions.',
    type: 'website',
  },
};

export default function ServicesPage() {
  return <ServicesView />;
}
