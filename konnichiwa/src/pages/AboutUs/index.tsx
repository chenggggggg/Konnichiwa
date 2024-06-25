import Banner from "../../components/Common/Banner";
import AboutUsSection from "../../components/UI/AboutUsSection";

export function AboutUs() {
	return (
        <div>
            <Banner pagetitle={'会社概要'} romanization={'Kaisha Gaiyō'} translation={'Over Ons'}/>
            <AboutUsSection />
        </div>
    );
}

export default AboutUs;