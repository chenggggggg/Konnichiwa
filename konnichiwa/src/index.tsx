import { render } from 'preact';
import { LocationProvider, Router, Route } from 'preact-iso';

import './style.css';

// Components
import { Header } from './components/Common/Header.js';
import { Footer } from './components/Common/Footer.js';
import { FormitableWidget } from './components/UI/FormitableWidget';

// Pages
import { NotFound } from './pages/_404.jsx';

import { Home } from './pages/Home/index.jsx';
import { Workshops } from './pages/Workshops/index.js';
import { ContactUs } from './pages/ContactUs/index.js';
import { SushiMenu } from './pages/SushiMenu/index.js';
import { TeppanyakiMenu } from './pages/TeppanyakiMenu';
import { Faq } from './pages/Faq';
import { AboutUs } from './pages/AboutUs';
import { Takeaway } from './pages/Takeaway';

export function App() {
    return (
        <LocationProvider>
                <Header />
                <main>
                    <Router>
                        <Route path="/" component={Home} />
                        <Route path="/sushi-menu" component={SushiMenu} />
                        <Route path="/teppanyaki-menu" component={TeppanyakiMenu} />
                        <Route path="/faq" component={Faq} />
                        <Route path="/workshops" component={Workshops} />
                        <Route path="/contact-us" component={ContactUs} />
                        <Route path="/takeaway" component={Takeaway} />
                        <Route path='/about-us' component={AboutUs} />
                        <Route default component={NotFound} />
                    </Router>
                    <FormitableWidget />
                </main>
                <Footer />
        </LocationProvider>
    );
}

render(<App />, document.getElementById('app'));