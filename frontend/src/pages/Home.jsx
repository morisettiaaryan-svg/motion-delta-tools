import React, { useState } from 'react';
import Header from '../components/Header';
import HeroLanding from '../components/HeroLanding';
import ServiceCategoryGrid from '../components/ServiceCategoryGrid';
import FeaturedRestaurantsCarousel from '../components/FeaturedRestaurantsCarousel';
import GroceryHighlightsGrid from '../components/GroceryHighlightsGrid';
import HomeServicesGrid from '../components/HomeServicesGrid';
import HowItWorksSteps from '../components/HowItWorksSteps';
import AppDownloadPromotion from '../components/AppDownloadPromotion';
import TestimonialsCarousel from '../components/TestimonialsCarousel';
import TrustStatsBar from '../components/TrustStatsBar';
import FinalCTABand from '../components/FinalCTABand';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div style={{ backgroundColor: '#ffffff', fontFamily: "UberMoveText, system-ui, 'Helvetica Neue', Arial, sans-serif" }}>
      <Header />
      <HeroLanding />
      <ServiceCategoryGrid />
      <FeaturedRestaurantsCarousel />
      <GroceryHighlightsGrid />
      <HomeServicesGrid />
      <HowItWorksSteps />
      <TrustStatsBar />
      <AppDownloadPromotion />
      <TestimonialsCarousel />
      <FinalCTABand />
      <Footer />
    </div>
  );
}
