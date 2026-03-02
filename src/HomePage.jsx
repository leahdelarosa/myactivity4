import { useEffect } from "react";

function HomePage() {

  useEffect(() => {
    document.title = "Home";
  }, []);

  return (
    <div className="container panel">
      <h1 className="mb-2">Welcome to Price Checker App</h1>

      <h2 className="muted">Conditional Rendering</h2>
      <p>
        Conditional rendering allows components to display content based on certain conditions.
      </p>

      <h2 className="muted">useEffect</h2>
      <p>
        useEffect is a React Hook used to perform side effects like updating the document title.
      </p>

      <h2 className="muted">Routing Components</h2>
      <p>
        BrowserRouter wraps the app. Routes and Route define pages. Link is used for navigation.
      </p>
    </div>
  );
}

export default HomePage;