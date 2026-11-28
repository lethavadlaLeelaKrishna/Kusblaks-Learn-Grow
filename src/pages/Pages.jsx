const PagePlaceholder = ({ title }) => (
  <div className="container mx-auto px-6 py-20 text-center">
    <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gradient">{title}</h1>
    <p className="text-gray-400 text-lg">Content coming soon...</p>
  </div>
);

export const Courses = () => <PagePlaceholder title="Courses" />;
export const Roadmaps = () => <PagePlaceholder title="Roadmaps" />;
export const Projects = () => <PagePlaceholder title="Projects" />;
export const About = () => <PagePlaceholder title="About" />;
