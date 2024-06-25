import './style.css';
import HeroSection from '../../components/UI/HeroSection';
import IntroductionSection from '../../components/UI/IntroductionSection';
import GallerySection from '../../components/UI/GallerySection';
import FaqCTASection from '../../components/UI/FaqCTASection';

export function Home() {
	return (
        <div>
            <HeroSection />
            {/* Additional sections will go here */}
            <IntroductionSection />
            <GallerySection />
            <FaqCTASection />
        </div>
    );
}

export default Home;