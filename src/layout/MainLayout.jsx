import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import BubbleCursor from '../components/background/BubbleCursor';

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-site text-white">
      <BubbleCursor />
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
