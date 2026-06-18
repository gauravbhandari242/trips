import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./assets/Components/Navbar";
import Footer from "./assets/Components/Footer";
import Home from "./assets/page/Home";
import Luxury from "./assets/page/Luxury";
import Upcoming from "./assets/page/Upcoming";
import CorporateTours from "./assets/page/CorporateTours";
import BlogsPage from "./assets/page/BlogsPage";
import AboutUs from "./assets/page/AboutUs";
import Payments from "./assets/page/Payments";
import GiftCards from "./assets/pages/GiftCards";
import EventsFestivalsPage from "./assets/pages/EventsFestivalsPage";
import WeekendGetawaysPage from "./assets/pages/WeekendGetawaysPage";
import CustomizedTrips from "./assets/page/CustomizedTrips";
import Contact from "./assets/Components/Homepage/Contact";
import TripsPage from "./assets/Components/TripsPage.jsx";
import FloatingContact from "./assets/Components/FloatingContact";
import Admin from "./assets/Components/AdminDashboard/Admin.jsx";
import Login from "./assets/Components/AdminDashboard/Login.jsx";
import Signup from "./assets/Components/AdminDashboard/Signup.jsx";
import SuperAdmin from "./assets/Components/AdminDashboard/Superadmin.jsx";
import { Navigate } from "react-router-dom";
import { Toaster } from 'react-hot-toast';
import ScrollToTopButton from "./assets/Components/ScrollToTopButton";
import UserProfile from "./assets/Components/UserProfile.jsx";




            //--- onclickbutton---//
import UpcomingExpeditions from "./assets/Components/UpcomingExpeditions";
import Explore from "./assets/Components/Explore";



// Dropdown Data Imports
import Europe from "./assets/dropdownData/Europe";
import Thailand from "./assets/dropdownData/Thailand";
import Bali from "./assets/dropdownData/Bali";
import Vietnam from "./assets/dropdownData/Vietnam";
import Dubai from "./assets/dropdownData/Dubai";
import Singapore from "./assets/dropdownData/Singapore";

// India Trips Imports
import Manali from "./assets/IndiaTrips/Manali";
import Ladakh from "./assets/IndiaTrips/Ladakh";
import Sikkim from "./assets/IndiaTrips/Sikkim";
import Goa from "./assets/IndiaTrips/Goa";
import Rajasthan from "./assets/IndiaTrips/Rajasthan";
import Kerala from "./assets/IndiaTrips/Kerala";

// Group Tours
import SpitiExpedition from "./assets/GroupTours/SpitiExpedition";
import MeghalayaAdventure from "./assets/GroupTours/MeghalayaAdventure";
import KashmirSummer from "./assets/GroupTours/KashmirSummer";

function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]); 

  const isAdminRoute = pathname.toLowerCase().startsWith('/admin') || pathname.toLowerCase().startsWith('/superadmin') || pathname.toLowerCase() === '/profile';

  return (
    <>
      {!isAdminRoute && <Navbar />}
      <main className={isAdminRoute ? "" : "min-h-screen"}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tripsPage" element={<TripsPage />} />
          <Route path="/luxury" element={<Luxury />} />
          <Route path="/upcoming" element={<Upcoming />} />
          <Route path="/corporateTours" element={<CorporateTours />} />
          <Route path="/blogsPage" element={<BlogsPage />} />
          <Route path="/aboutUs" element={<AboutUs />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/giftCards" element={<GiftCards />} />
          <Route path="/eventsFestivalsPage" element={<EventsFestivalsPage />} />
          <Route path="/weekendGetawaysPage" element={<WeekendGetawaysPage />} />
          <Route path="/customized" element={<CustomizedTrips />} />
          <Route path="/contact" element={<Contact />} />

          {/* International Destinations */}
          <Route path="/destinations/europe" element={<Europe />} />
          <Route path="/destinations/thailand" element={<Thailand />} />
          <Route path="/destinations/bali" element={<Bali />} />
          <Route path="/destinations/vietnam" element={<Vietnam />} />
          <Route path="/destinations/dubai" element={<Dubai />} />
          <Route path="/destinations/singapore" element={<Singapore />} />

          {/* India Destinations */}
          <Route path="/destinations/manali" element={<Manali />} />
          <Route path="/destinations/ladakh" element={<Ladakh />} />
          <Route path="/destinations/sikkim" element={<Sikkim />} />
          <Route path="/destinations/goa" element={<Goa />} />
          <Route path="/destinations/rajasthan" element={<Rajasthan />} />
          <Route path="/destinations/kerala" element={<Kerala />} />

          {/* Group Tours */}
          <Route path="/destinations/spiti-expedition" element={<SpitiExpedition />} />
          <Route path="/destinations/meghalaya-Adventure" element={<MeghalayaAdventure />} />
          <Route path="/destinations/kashmir-summer" element={<KashmirSummer />} />

          {/* FIXED: Yeh path component ke navigate("/upcoming-expeditions") se match hona chahiye */}
          <Route path="/upcoming-expeditions" element={<UpcomingExpeditions />} />
          <Route path="/explore" element={<Explore />} />


          {/* Admin Routes */}
          <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin/signup" element={<Signup />} />
          <Route path="/admin/dashboard" element={<Admin />} />
          <Route path="/superadmin" element={<SuperAdmin />} />
          <Route path="/profile" element={<UserProfile />} />



        </Routes>
      </main>
      {!isAdminRoute && <ScrollToTopButton />}
      {!isAdminRoute && <FloatingContact />}
      {!isAdminRoute && <Footer />}
      <Toaster position="top-center" reverseOrder={false} toastOptions={{ className: 'text-sm font-bold shadow-2xl rounded-2xl' }} />
    </>
  );
}

export default App;