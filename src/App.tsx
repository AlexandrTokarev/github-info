import { GitHubProvider } from './context/github';
import { PageProvider } from './context/page';
import { Header } from './widgets/Header';
import { AppContent } from './AppContent';

export default function App() {
  return (
    <GitHubProvider>
      <PageProvider>
        <Header />
        <AppContent />
      </PageProvider>
    </GitHubProvider>
  );
}
