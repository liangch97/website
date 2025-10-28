import { Route, Routes } from 'react-router-dom';
import { Footer, Header } from './components/layout';
import { CatalogPage } from './pages/CatalogPage';
import { HomePage } from './pages/HomePage';
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.app}>
      <Header />
      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<CatalogPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
