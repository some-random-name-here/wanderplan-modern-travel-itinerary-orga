
import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Trips from "./pages/Trips";
import Tripoverview from "./pages/Tripoverview";
import Triptimeline from "./pages/Triptimeline";
import Tripmap from "./pages/Tripmap";
import Tripdetails from "./pages/Tripdetails";
import Tripdocuments from "./pages/Tripdocuments";
import Tripcollaborators from "./pages/Tripcollaborators";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

function App() {
  return (
    <HeroUIProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Layout>
          <Routes>
                  <Route path="/" element={<Landing />} />
      <Route path="/trips" element={<Trips />} />
      <Route path="/trips/:id" element={<Tripoverview />} />
      <Route path="/trips/:id/timeline" element={<Triptimeline />} />
      <Route path="/trips/:id/map" element={<Tripmap />} />
      <Route path="/trips/:id/details" element={<Tripdetails />} />
      <Route path="/trips/:id/documents" element={<Tripdocuments />} />
      <Route path="/trips/:id/collaborators" element={<Tripcollaborators />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/settings" element={<Settings />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HeroUIProvider>
  );
}

export default App;
