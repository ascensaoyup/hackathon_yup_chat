import Header from './components/Header';
import ChatWidget from './components/ChatWidget';
import Home from './pages/Home';

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="main">
        <Home />
      </main>
      <ChatWidget />
    </div>
  );
}
