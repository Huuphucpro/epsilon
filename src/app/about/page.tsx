import AboutView from 'src/sections/about/view/about-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Giới thiệu | Epsilon Technology Solutions',
  description:
    'Tìm hiểu về Epsilon - đối tác công nghệ đáng tin cậy với 8+ năm kinh nghiệm. Câu chuyện, giá trị cốt lõi và đội ngũ chuyên gia.',
  keywords:
    'epsilon about, giới thiệu, công ty công nghệ, đội ngũ, giá trị cốt lõi, vietnam technology company',
  openGraph: {
    title: 'Giới thiệu | Epsilon Technology Solutions',
    description: 'Tìm hiểu về Epsilon - đối tác công nghệ đáng tin cậy với 8+ năm kinh nghiệm.',
    type: 'website',
  },
};

export default function AboutPage() {
  return <AboutView />;
}
