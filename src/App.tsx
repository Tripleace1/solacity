import './App.css';
import { useTranslation } from 'react-i18next';
import { DesignWorkshop } from './ui/DesignWorkshop';
import { LanguageSwitcher } from './ui/LanguageSwitcher';
import { FeedbackWidget } from './ui/FeedbackWidget';

function App() {
  const { t } = useTranslation();
  return (
    <div className="solacity-shell">
      <header className="solacity-header">
        <div>
          <h1>{t('app.title')}</h1>
          <p>{t('app.subtitle')}</p>
        </div>
        <LanguageSwitcher />
      </header>
      <DesignWorkshop />
      <FeedbackWidget />
    </div>
  );
}

export default App;
