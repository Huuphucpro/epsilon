// sections
import HomeView from 'src/sections/home/view/home-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Duong Minh Thuan | Senior Software Engineer',
  description:
    'Senior Software Engineer with 7+ years of experience in web development. Specializing in ReactJS, Angular, and modern web technologies.',
  keywords:
    'Duong Minh Thuan, software engineer, web development, ReactJS, Angular, frontend developer, Ho Chi Minh City',
  authors: [{ name: 'Duong Minh Thuan' }],
  openGraph: {
    title: 'Duong Minh Thuan | Senior Software Engineer Portfolio',
    description:
      'Experienced software engineer specializing in front-end development with expertise in ReactJS, Angular, and modern web technologies.',
    type: 'website',
    locale: 'vi_VN',
    alternateLocale: 'en_US',
  },
};

export default function HomePage() {
  return <HomeView />;
}
