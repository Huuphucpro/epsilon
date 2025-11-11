'use client';

import EpsilonDashboardHero from '../epsilon-dashboard-hero';
import EpsilonAnalytics from '../epsilon-analytics';
import EpsilonDataTables from '../epsilon-data-tables';
import EpsilonPortfolioGrid from '../epsilon-portfolio-grid';

// ----------------------------------------------------------------------

export default function EpsilonView() {
  return (
    <>
      <EpsilonDashboardHero />

      <EpsilonAnalytics />

      <EpsilonDataTables />

      <EpsilonPortfolioGrid />
    </>
  );
}
