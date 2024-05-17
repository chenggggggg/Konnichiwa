import Banner from '../../components/Common/Banner';
import ContactSection from '../../components/UI/ContactSection';
import './style.css';

export function ContactUs() {
    return (
        <div>
            <Banner pagetitle={'お問い合わせ'} romanization={'o-toiawase'} translation={'Contact Us'} />
            <ContactSection />
        </div>
    );
}

export default ContactUs;