import React from 'react';
import Layout from '../components/layout/Layout';
import Hero from '../components/home/Hero';
import FeaturedResources from '../components/home/FeaturedResources';
import AboutSection from '../components/home/AboutSection';
import Partners from '../components/home/Partners';
import UpcomingPrograms from '../components/home/UpcomingPrograms';
import Testimonials from '../components/home/Testimonials';
import LatestNews from '../components/home/LatestNews';
// import CallToAction from '../components/home/CallToAction';
import BookingPreview from '../components/home/BookingPreview';

const HomePage: React.FC = () => {
  return (
    <Layout>
      <Hero />
      <AboutSection />
      <FeaturedResources />
      <BookingPreview />
      <UpcomingPrograms />
      <Testimonials />
      <Partners />
      <LatestNews />
      {/* <CallToAction /> */}
    </Layout>
  );
};

export default HomePage;