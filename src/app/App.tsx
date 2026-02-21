import { AppRouter } from '@/app/providers/router';
import { Header } from '@/widgets/header/ui/Header';

export function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="page-content">
        <AppRouter />
      </main>
    </div>
  );
}
