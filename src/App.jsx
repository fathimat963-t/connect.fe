import { Routes, Route } from "react-router-dom";

import Navbar from "./components.jsx/Navbar";
import Sidebar from "./components.jsx/Sidebar";

import AddContact from "./pages.jsx/AddContact";
import ContactList from "./pages.jsx/ContactList";
import Home from "./pages.jsx/Home";
import EditContact from "./pages.jsx/EditContact";
import ViewContact from "./pages.jsx/ViewContact";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import image from "./assets/image.jpg";

function App() {
  return (
    <div
      className="min-h-screen text-white w-full"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      <Navbar />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add-contact" element={<AddContact />} />
            <Route path="/contact-list" element={<ContactList />} />
            <Route path="/edit-contact/:id" element={<EditContact />} />
            <Route path="/view-contact/:id" element={<ViewContact />} />
          </Routes>
        </main>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="colored"
      />
    </div>
  );
}

export default App;