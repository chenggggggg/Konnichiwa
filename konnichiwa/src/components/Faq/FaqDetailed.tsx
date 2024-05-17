import { h } from 'preact';
import { useState } from 'preact/hooks';
import FaqItem from './FaqItem'; // Make sure to import the FaqItem component

export function FaqDetailed() {
    const [openIndex, setOpenIndex] = useState(-1);

    const toggleFAQ = (index) => {
        setOpenIndex(currentIndex => currentIndex === index ? -1 : index);
    };

    const questions = [
        { 
            question: "Wat is teppanyaki?", 
            answer: "Teppanyaki is een Japanse kookstijl waarbij voedsel wordt bereid op een hete plaat, genaamd \"teppan\". Koks bereiden vaak gerechten zoals vlees, vis en groenten direct voor de gasten aan tafel, waarbij ze spectaculaire kooktechnieken laten zien."
        },
        { 
            question: "Vegetarisch/veganistisch?", 
            answer: "Ja, het is wenselijk om dit van tevoren aan te geven, bij voorkeur 48 uur van tevoren, zodat we ons hierop kunnen voorbereiden met onze inkoop."
        },
        { 
            question: "Kan ik kiezen uit verschillende sauzen?", 
            answer: "We werken inderdaad met verschillende sauzen, maar bij elk gerecht is de saus al vastgesteld. Klanten hebben geen optie om de saus te veranderen."
        },
        { 
            question: "Kunnen kinderen deelnemen aan een Teppanyaki-diner?", 
            answer: "We hebben geen kinder menu’s. Kinderen kunnen een menu delen of bepaalde gerechten bestellen in overleg."
        },
        { 
            question: "Zijn er speciale evenementen of shows tijdens het Teppanyaki-diner?", 
            answer: "Bij Konnichiwa focussen we ons voornamelijk op fine dining, waarbij we hoogwaardige ingrediënten gebruiken om heerlijke gerechten te creëren. Hoewel we geen specifieke shows of entertainment aanbieden tijdens het diner, bieden we wel catering op locatie voor evenementen. Voor meer informatie over onze mogelijkheden, neem gerust contact met ons op via info@konnichiwa.nl."
        },
        { 
            question: "Hoe lang duurt een Teppanyaki-diner?", 
            answer: "Teppanyaki-diners duren doorgaans de hele avond, met een gemiddelde duur van 2 uur. Indien gasten na het diner andere plannen hebben, kunnen we dit in overleg aanpassen."
        },
        { 
            question: "Wat is het assortiment op het sushimenu?", 
            answer: "Het assortiment op ons sushimenu omvat voornamelijk Tokyo-style sushi, met een uitgebreide selectie van Amerikaanse inside-out varianten, die we onze \"Classic Konnichiwa Rolls\" noemen."
        },
        { 
            question: "Zijn er dagelijkse/seizoensgebonden specials?", 
            answer: "Ja, we bieden dagelijkse of seizoensgebonden specials aan. U kunt navraag doen naar de chef's special of kiezen voor een dagelijkse moriawase voor een unieke culinaire ervaring."
        },
        { 
            question: "Wat is de kwaliteit van de vis en ingrediënten?", 
            answer: "De kwaliteit van onze vis en ingrediënten is van het hoogste niveau. We ontvangen dagelijks verse leveringen van vis en groenten via gerenommeerde visleveranciers die zich specialiseren in het leveren aan vooraanstaande sushi-restaurants."
        },
        { 
            question: "Is er een dresscode?", 
            answer: "We hanteren geen specifieke dresscode, maar we hechten wel waarde aan het creëren van een bijzondere ervaring voor onze gasten tijdens hun verblijf bij Konnichiwa."
        },
        { 
            question: "Rolstoel ondersteuning", 
            answer: "We hebben een oprijplank bij de ingang voor gemakkelijke toegang. Het is echter belangrijk op te merken dat deze niet optimaal geschikt zijn voor elektrische rolstoelen. In dit geval kunt u rekenen op onze assistentie. Houd er rekening mee dat onze toiletten alleen via een trap bereikbaar zijn."
        }
    ];

    return (
        <div className="bg-sakura-pink text-hinoki-wood">
            <div className="container mx-auto md:max-w-4xl px-5 py-20">
                <h2 class="font-black text-2xl text-center">
                    よくある質問
                </h2>
                <p class="block italic text-sm text-center">(Yoku aru shitsumon)</p>
                <h2 class="font-black text-2xl text-center">Frequently Asked Questions</h2>
                <div className="divide-y divide-hinoki-wood divide-solid py-5">
                    {questions.map((item, index) => (
                        <FaqItem
                            key={index}
                            question={item.question}
                            answer={item.answer}
                            index={index}
                            toggle={toggleFAQ}
                            isOpen={openIndex === index}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default FaqDetailed;
