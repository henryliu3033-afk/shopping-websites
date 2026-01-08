import NavBar from "./components/nav/nav.jsx";
import { Outlet } from "react-router-dom";
function App() {
  return (
    <>
      <div>
        <div className="shrink-0">
          <NavBar />
        </div>
        <Outlet />
      </div>
    </>
  );
}

export default App;
