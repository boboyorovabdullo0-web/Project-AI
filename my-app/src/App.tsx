import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useApp } from "./AppContext";

import Location from "./companent/Location";
import Presentation from "./companent/presentation";
import LoginWexie from "./companent/LoginWexie";
import RegisterWexie from "./companent/RegisterWexie";
import Dashboard from "./companent/Dashboard";
import Profile from "./companent/Profile";
import AIChatWidget from "./companent/AIChatWidget";
import Home from "./companent/Home";
import Organization from "./companent/Organization";
import Applications from "./companent/Applications";
import Jobs from "./companent/Jobs";
import Messages from "./companent/Messages";
import Connections from "./companent/Connections";
import Notifications from "./companent/Notifications";

import MainLayout from "./companent/MainLayout";

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useApp();
  return isAuthenticated ? <MainLayout>{children}</MainLayout> : <Navigate to="/login" replace />;
};

const App = () => {
  const { isAuthenticated } = useApp();

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Presentation />} />
        <Route path="/Presentation" element={<Navigate to="/" replace />} />
        <Route path="/login" element={isAuthenticated ? <Navigate to="/home" replace /> : <LoginWexie />} />
        <Route path="/register" element={isAuthenticated ? <Navigate to="/home" replace /> : <RegisterWexie />} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/home" element={<PrivateRoute><Home /></PrivateRoute>} />
        <Route path="/jobs" element={<PrivateRoute><Jobs /></PrivateRoute>} />
        <Route path="/applications" element={<PrivateRoute><Applications /></PrivateRoute>} />
        <Route path="/applications/:jobId" element={<PrivateRoute><Applications /></PrivateRoute>} />
        <Route path="/messages" element={<PrivateRoute><Messages /></PrivateRoute>} />
        <Route path="/connections" element={<PrivateRoute><Connections /></PrivateRoute>} />
        <Route path="/notifications" element={<PrivateRoute><Notifications /></PrivateRoute>} />
        <Route path="/organization" element={<PrivateRoute><Organization /></PrivateRoute>} />
        <Route path="/organization/:id" element={<PrivateRoute><Organization /></PrivateRoute>} />
        <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
        <Route path="/profile/:id" element={<PrivateRoute><Profile /></PrivateRoute>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <AIChatWidget />
    </Router>
  );
};

export default App;