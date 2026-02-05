import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import MyNavbar from "./components/MyNavbar";
import Footer from "./components/Footer";
import { ToastContainer } from "react-toastify";
import { useState } from "react";

function App() {
  const [search, setSearch] = useState("");

  return (
    <BrowserRouter>
      <MyNavbar setSearch={setSearch} />
      <AppRoutes search={search} />
      <Footer />
      <ToastContainer />
    </BrowserRouter>
  );
}

export default App;
