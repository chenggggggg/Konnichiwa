import Banner from '../../components/Common/Banner';
import FaqDetailed from '../../components/Faq/FaqDetailed';

import './style.css';

export function Faq() {
    return (
        <div>
            <Banner pagetitle={'エフエーキュー'} romanization={'efu-e-kyuu'} translation={'FAQ'}/>
            <FaqDetailed />
        </div>
    );
}

export default Faq;