import ThemeProviders from "./providers/ThemeProviders";
import AppRouter from "./router";

function App() {
  return (
    <ThemeProviders>
      <AppRouter />
    </ThemeProviders>
  );
}

export default App;