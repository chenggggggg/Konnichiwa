import Banner from '../../components/Common/Banner';
import WorkshopSection from '../../components/UI/WorkshopSection';
import './style.css';

export function Workshops() {
    return (
        <div>
            <Banner pagetitle={'ワークショップ'} romanization={'wākushoppu'} translation={'Workshops'} />
            <WorkshopSection />
        </div>
    );
}

export default Workshops;