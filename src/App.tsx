import './App.css'
import Maincontent from 'maincontent/App'
import Header from './components/header/Header'
import Footer from './components/footer/Footer'
import "@sergio/styleguide";

export default function App() {
  return (
    <div className="layout">
      <Header />

      <main className="layout__content">
        <div className="shell-container">
          <div className="row">
            <div className="col col-12">
              <Maincontent />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>

  );
}

