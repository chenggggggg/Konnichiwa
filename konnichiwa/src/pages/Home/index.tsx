import './style.css';
import HeroSection from '../../components/HeroSection';
import IntroductionSection from '../../components/IntroductionSection';

export function Home() {
	return (
        <div>
            <HeroSection />
            {/* Additional sections will go here */}
            <IntroductionSection />
        </div>
    );
}

export default Home;