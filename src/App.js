import "./App.css";
import Login from "./Components/login";
import Register from "./Components/register";
import Home from "./Components/home";
import { Routes, Route } from "react-router";


function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home/*" element={<Home />} />
      </Routes>
    </div>
  );
}

export default App;
