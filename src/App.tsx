
import './App.css'
import { LanguageProvider } from './i18n/LanguageContext'
import AppContent from './components/AppContent'

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  )
}

export default App
