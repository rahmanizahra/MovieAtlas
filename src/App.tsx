import { QueryClientProvider } from '@tanstack/react-query';
import { I18nProvider } from './i18n/I18nProvider';
import { AppRouter } from './routes/AppRouter';
import { queryClient } from './services/queryClient';

export function App() {
  return (
    <I18nProvider>
      <QueryClientProvider client={queryClient}>
        <AppRouter />
      </QueryClientProvider>
    </I18nProvider>
  );
}
