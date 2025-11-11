import ProjectsView from 'src/sections/projects/view/projects-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Portfolio dự án | Epsilon Technology Solutions',
  description:
    'Khám phá portfolio đa dạng của Epsilon: Web Development, Mobile Apps, AI/ML, Cloud Solutions và các dự án công nghệ tiên tiến.',
  keywords:
    'epsilon portfolio, dự án, web development, mobile app, AI ML, cloud solutions, case studies, vietnam',
  openGraph: {
    title: 'Portfolio dự án | Epsilon Technology Solutions',
    description: 'Khám phá portfolio đa dạng của Epsilon với các dự án công nghệ tiên tiến.',
    type: 'website',
  },
};

export default function ProjectsPage() {
  return <ProjectsView />;
}
