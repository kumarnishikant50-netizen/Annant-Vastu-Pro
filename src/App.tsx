/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { SettingsProvider } from './contexts/SettingsContext';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import VastuChakra from './pages/VastuChakra';
import FloorPlanAnalyzer from './pages/FloorPlanAnalyzer';
import InstantAnalyzer from './pages/InstantAnalyzer';
import ManualReport from './pages/ManualReport';
import Assistant from './pages/Assistant';
import Settings from './pages/Settings';
import ReportView from './pages/ReportView';
import ApplianceAnalyzer from './pages/ApplianceAnalyzer';
import KundaliMaker from './pages/KundaliMaker';
import PalmReader from './pages/PalmReader';
import CompassMap from './pages/CompassMap';

export default function App() {
  return (
    <AuthProvider>
      <SettingsProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="chakra" element={<VastuChakra />} />
              <Route path="analyzer" element={<FloorPlanAnalyzer />} />
              <Route path="instant" element={<InstantAnalyzer />} />
              <Route path="report" element={<ManualReport />} />
              <Route path="report/:id" element={<ReportView />} />
              <Route path="assistant" element={<Assistant />} />
              <Route path="appliances" element={<ApplianceAnalyzer />} />
              <Route path="kundali" element={<KundaliMaker />} />
              <Route path="palm-reader" element={<PalmReader />} />
              <Route path="settings" element={<Settings />} />
              <Route path="compass" element={<CompassMap />} />
            </Route>
          </Routes>
        </Router>
      </SettingsProvider>
    </AuthProvider>
  );
}
