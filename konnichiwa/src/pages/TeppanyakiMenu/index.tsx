import Banner from '../../components/Common/Banner';
import './style.css';

export function TeppanyakiMenu() {
    return (
        <div>
            <Banner pagetitle={'鉄板焼きメニュー'} romanization={'teppanyaki menyū'} translation={'Teppanyaki Menu'} />
            <iframe class={'w-full h-screen'} style="border: 1px solid #777;" src="https://indd.adobe.com/embed/a8f38b31-03cc-451d-a490-9237f242f932?startpage=1&allowFullscreen=true" width="525px" height="371px" frameborder="0" allowFullScreen></iframe>
        </div>
    );
}

export default TeppanyakiMenu;