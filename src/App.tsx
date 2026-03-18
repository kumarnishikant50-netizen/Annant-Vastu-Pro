/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { SettingsProvider } from './contexts/SettingsContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import VastuChakra from './pages/VastuChakra';
import FloorPlanAnalyzer from './pages/FloorPlanAnalyzer';
import InstantAnalyzer from './pages/InstantAnalyzer';
import ManualReport from './pages/ManualReport';
import Assistant from './pages/Assistant';
import Settings from './pages/Settings';

export default function App() {
  return (
    <SettingsProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="chakra" element={<VastuChakra />} />
            <Route path="analyzer" element={<FloorPlanAnalyzer />} />
            <Route path="instant" element={<InstantAnalyzer />} />
            <Route path="report" element={<ManualReport />} />
            <Route path="assistant" element={<Assistant />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </Router>
    </SettingsProvider>
  );
}
