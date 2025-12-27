import { useEffect, useState } from "react";
import Loading from "./components/Loading";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 2500);
  }, []);

  return loading ? <Loading /> : (
    <div>
      {/* YOUR ACTUAL APP CONTENT / ROUTES HERE */}
    </div>
  );
}

export default App;
