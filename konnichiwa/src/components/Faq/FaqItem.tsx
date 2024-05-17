import { h, Fragment } from 'preact';
import { useRef, useEffect, useState } from 'preact/hooks';

export function FAQItem({ question, answer, index, toggle, isOpen }) {
    const contentRef = useRef(null);
    const [height, setHeight] = useState(isOpen ? 'auto' : '0px');

    const handleClick = () => {
        toggle(index);
    };

    useEffect(() => {
        if (isOpen) {
            setHeight(`${contentRef.current.scrollHeight}px`);
        } else {
            setHeight('0px');
        }
    }, [isOpen]);

    return (
        <div className="py-3">
            <h2 className="text-xl font-bold">
                <button onClick={handleClick} className={`text-left w-full focus:outline-none ${isOpen ? 'text-flamingo-pink' : 'text-hinoki-wood'}`}>
                    {question}
                </button>
            </h2>
            <div
                ref={contentRef}
                style={{ height: height, overflow: 'hidden', transition: 'height 0.5s ease' }}
                className="transition-height duration-500 ease-in-out overflow-hidden"
            >
                <p className="mt-2 p-2">
                    {answer}
                </p>
            </div>
        </div>
    );
}

export default FAQItem;