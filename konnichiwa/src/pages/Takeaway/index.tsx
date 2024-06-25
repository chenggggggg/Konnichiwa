import Banner from '../../components/Common/Banner';
import EcwidSection from '../../components/UI/EcwidSection';
import '../Takeaway/style.css';

export function Takeaway() {

  return (
    <div>      
      <Banner pagetitle={'持ち帰り'} romanization={'Mochikaeri'} translation={'Afhaal'} />
      <EcwidSection />
    </div>
  );
}

export default Takeaway;