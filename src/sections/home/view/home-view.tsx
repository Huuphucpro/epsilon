'use client';

import { SettingsDrawer } from 'src/components/settings';
import SettingsButton from 'src/components/settings/settings-button';
import HomeHero from '../home-hero';
import HomeAbout from '../home-about';
import HomeSkills from '../home-skills';
import HomeServices from '../home-services';
import HomeProjects from '../home-projects';
import HomeExperience from '../home-experience';
import HomeTestimonials from '../home-testimonials';
import HomeBlog from '../home-blog';
import HomeContact from '../home-contact';

export default function HomeView() {
  return (
    <>
      <HomeHero />
      <HomeAbout />
      <HomeSkills />
      <HomeServices />
      <HomeProjects />
      <HomeExperience />
      <HomeTestimonials />
      <HomeBlog />
      <HomeContact />

      <SettingsButton />
      <SettingsDrawer />
    </>
  );
}
