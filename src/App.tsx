/**
 * App Component
 * The root component of the application.
 * It wraps the TicTacToe game component and provides main layout structure.
 */

import TicTacToe from "./components/TicTacToe";
/**
 * Importing the TicTacToe game component to render inside the app.
 */

const App: React.FC = (): React.ReactNode => {
  /**
   * Main render function of the App component.
   * Provides a container for layout and centers the TicTacToe game.
   */
  return (
    <div className="app">
      {/* Main app wrapper */}

      <div className="app-container">
        {/* Container for app layout */}

        <div className="app-content">
          {/* Content wrapper */}

          <div className="container mx-auto text-center">
            {/* Centers the TicTacToe component */}
            <TicTacToe />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
/**
 * Exporting the App component as default.
 */
