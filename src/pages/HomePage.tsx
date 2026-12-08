import React, { useEffect } from 'react';
import { Hero } from '../components/sections/Hero';
import { AudienceTabs } from '../components/sections/AudienceTabs';
import { InteractivePhoneEmulator } from '../components/emulator/InteractivePhoneEmulator';
import { PachoStories } from '../components/sections/PachoStories';
import { TechPortal } from '../components/sections/TechPortal';
import { usePageMeta } from '../lib/pageMeta';
import { absoluteUrl } from '../config/site';

export const HomePage: React.FC = () => {
  usePageMeta({ canonical: absoluteUrl('/') });

  // Al llegar desde otra página con un ancla (/#emulador), baja a la sección.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <Hero />
      <AudienceTabs />
      <InteractivePhoneEmulator />
      <PachoStories />
      <TechPortal />
    </>
  );
};
