import { useRef, useEffect } from "react";
import "./App.css";

function App() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleFocus = () => {
    inputRef.current.focus();
  };

  return (
    <div className="container">
      <h1>useRef Practice</h1>

      <input
        ref={inputRef}
        type="text"
        placeholder="Type something..."
      />

      <button onClick={handleFocus}>
        Focus Input
      </button>
    </div>
  );
}

export default App;