import { Routes, Route } from "react-router-dom";
import Experts from "./pages/Experts";
import ExpertDetails from "./pages/ExpertDetails";
import BookingPage from './pages/BookingPage';
import BookingForm from './pages/BookingForm';
import Footer from "./pages/Footer";
import Navbar from "./pages/Navbar";

export default function App() {
  return (
  <div>
    <Navbar/>
      <Routes>
        {/* Experts List */}
        <Route path="/" element={<Experts />} />

        {/* Expert Details */}
        <Route path="/experts/:id" element={<ExpertDetails />} />

        {/* Booking Page */}
        <Route path="/booking/:expertId" element={<BookingPage />} />

        {/* Booking Form */}
        <Route path="/booking" element={<BookingForm />} />
      </Routes>
      <Footer/>
 </div>
  );
}
// expertId