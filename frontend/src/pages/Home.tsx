import { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ClassesSection from '../components/ClassesSection';
import TrainersSection from '../components/TrainersSection';
import PlansSection from '../components/PlansSection';
import TransformationSection from '../components/TransformationSection';
import BmiCalculator from '../components/BmiCalculator';
import JoinForm from '../components/JoinForm';
import WhatsAppButton from '../components/WhatsAppButton';
import Footer from '../components/Footer';
import type { PlanName } from '../types';

export default function Home() {
  const [plan, setPlan] = useState<PlanName>('Basic');

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ClassesSection />
        <TrainersSection />
        <PlansSection onSelect={setPlan} />
        <TransformationSection />
        <BmiCalculator />
        <JoinForm plan={plan} onPlanChange={setPlan} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}