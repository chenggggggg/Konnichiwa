import Banner from '../../components/Common/Banner';
import './style.css';

export function SushiMenu() {
    return (
        <div>
            <Banner pagetitle={'寿司メニュー'} romanization={'sushi menyū'} translation={'Sushi Menu'} />
            <iframe class={'w-full h-screen'} style="border: 1px solid #777;" src="https://indd.adobe.com/embed/e5c7a15e-9a1f-4ad0-b73b-48d7d37cf6f0?startpage=1&allowFullscreen=true" width="650px" height="460px" frameborder="0" allowFullScreen></iframe>
        </div>
    );
}

export default SushiMenu;