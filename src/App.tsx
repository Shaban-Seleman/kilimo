import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './screens/Dashboard';
import { Marketplace } from './screens/Marketplace';
import { FarmingActivities } from './screens/FarmingActivities';
import { AgriLearn } from './screens/AgriLearn';
import { Profile } from './screens/Profile';
import { SMEDirectory } from './screens/SMEDirectory';
import { OpportunityDetail } from './screens/OpportunityDetail';
import { AIAdvisory } from './screens/AIAdvisory';
import { MarketPrices } from './screens/MarketPrices';
import { WeatherDetail } from './screens/WeatherDetail';
import { SellCrop } from './screens/SellCrop';
import { CropDetail } from './screens/CropDetail';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="marketplace" element={<Marketplace />} />
          <Route path="activities" element={<FarmingActivities />} />
          <Route path="learn" element={<AgriLearn />} />
          <Route path="profile" element={<Profile />} />
          <Route path="sme-directory" element={<SMEDirectory />} />
          <Route path="opportunity/:id" element={<OpportunityDetail />} />
          <Route path="ai-advisory" element={<AIAdvisory />} />
          <Route path="market-prices" element={<MarketPrices />} />
          <Route path="weather" element={<WeatherDetail />} />
          <Route path="sell-crop" element={<SellCrop />} />
          <Route path="crop-detail/:id" element={<CropDetail />} />
        </Route>
      </Routes>
    </Router>
  );
}
