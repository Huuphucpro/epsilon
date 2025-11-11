import ContactView from 'src/sections/contact/view/contact-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Liên hệ | Epsilon Technology Solutions',
  description:
    'Liên hệ với Epsilon để được tư vấn miễn phí về các giải pháp công nghệ. Đội ngũ chuyên gia sẵn sàng hỗ trợ 24/7.',
  keywords: 'epsilon contact, liên hệ, tư vấn công nghệ, báo giá, support, vietnam',
  openGraph: {
    title: 'Liên hệ | Epsilon Technology Solutions',
    description: 'Liên hệ với Epsilon để được tư vấn miễn phí về các giải pháp công nghệ.',
    type: 'website',
  },
};

export default function ContactPage() {
  return <ContactView />;
}
