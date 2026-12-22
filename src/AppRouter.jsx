import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import ScrollToTop from './components/layout/ScrollToTop.jsx';
import FloatingContact from './components/layout/FloatingContact.jsx';

import HomePage from './components/pages/HomePage';
import WorkerHubPage from './pages/worker/WorkerHubPage';
import RolePage from './pages/worker/RolePage';
import LocationPage from './pages/worker/LocationPage';
import RoleLocationPage from './pages/worker/RoleLocationPage';
import JobDetailPage from './pages/worker/JobDetailPage';
import UrgentHiringHubPage from './pages/worker/UrgentHiringHubPage';
import UrgentVacancyPage from './pages/worker/UrgentVacancyPage';
import WorkerRolesDirectoryPage from './pages/worker/WorkerRolesDirectoryPage';
import WorkerOnboardingPage from './pages/worker/WorkerOnboardingPage';
import GetAJobPage from './pages/worker/GetAJobPage';
import WorkerHowItWorksPage from './pages/worker/WorkerHowItWorksPage';
import WorkerFAQPage from './pages/worker/WorkerFAQPage';

import ServicesHubPage from './pages/hirer/ServicesHubPage';
import IndividualServicePage from './pages/hirer/IndividualServicePage';
import IndividualServiceLocationPage from './pages/hirer/IndividualServiceLocationPage';
import ServiceCategoryDirectoryPage from './pages/hirer/ServiceCategoryDirectoryPage';
import ServiceHowItWorksPage from './pages/hirer/ServiceHowItWorksPage';
import ServiceFAQPage from './pages/hirer/ServiceFAQPage';
import ServiceHiringFlowPage from './pages/hirer/ServiceHiringFlowPage';
import DirectContactPage from './pages/hirer/DirectContactPage';

import B2BHirerHubPage from './pages/b2b/B2BHirerHubPage';
import B2BServicePage from './pages/b2b/B2BServicePage';
import B2BServiceLocationPage from './pages/b2b/B2BServiceLocationPage';
import KarnatakaStateHubPage from './pages/b2b/karnataka/KarnatakaStateHubPage';
import KarnatakaProgrammaticComboPage from './pages/b2b/karnataka/KarnatakaProgrammaticComboPage';
import KarnatakaMinimumWagesPage from './pages/b2b/karnataka/KarnatakaMinimumWagesPage';
import BulkManpowerCostCalculator from './pages/b2b/karnataka/BulkManpowerCalculatorPage';

import ITINationalHubPage from './pages/iti/ITINationalHubPage';
import ITIStateHubPage from './pages/iti/ITIStateHubPage';
import ITIDemandPage from './pages/iti/ITIDemandPage';
import ITIWorkerJobPage from './pages/iti/ITIWorkerJobPage';
import ITIBenchmarkReportPage from './pages/iti/ITIBenchmarkReportPage';

import ContractorPage from './pages/contractor/ContractorPage';
import CorporatePage from './pages/corporate/CorporatePage';

import AboutPage from './pages/shared/AboutPage';
import ContactPage from './pages/shared/ContactPage';
import FAQPage from './pages/shared/FAQPage';
import GuidesPage from './pages/shared/GuidesPage';
import DirectoryPage from './pages/shared/DirectoryPage';
import TalentDatabasePage from './pages/shared/TalentDatabasePage';
import PrivacyPolicyPage from './pages/shared/PrivacyPolicyPage';
import TermsOfServicePage from './pages/shared/TermsOfServicePage';
import RefundPolicyPage from './pages/shared/RefundPolicyPage';
import GrievanceRedressalPage from './pages/shared/GrievanceRedressalPage';
import UCServicePage from './pages/hirer/UCServicePage';
import UCCheckoutPage from './pages/hirer/UCCheckoutPage';
import UCUnlockedWorkersPage from './pages/hirer/UCUnlockedWorkersPage';
import UCOrdersPage from './pages/hirer/UCOrdersPage';
import PostJobPage from './pages/hirer/PostJobPage';
import UserProfilePage from './pages/user/UserProfilePage';
import WorkerDashboardPage from './pages/worker/WorkerDashboardPage';
import UserPostedJobsPage from './pages/user/UserPostedJobsPage';
import { useParams, useLocation } from 'react-router-dom';

function ServiceDispatcher() {
  return <IndividualServicePage />;
}

function JobRoleDispatcher() {
  const { role } = useParams();
  if (role && role.toLowerCase().startsWith('iti-')) {
    return <ITIWorkerJobPage roleSlugProp={role} />;
  }
  return <RolePage />;
}

function UrgentVacancyRouteDispatcher() {
  const { vacancySlug } = useParams();
  return <UrgentVacancyPage vacancySlugProp={vacancySlug} />;
}

export default function AppRouter() {
  const location = useLocation();
  const hideHeaderFooter = location.pathname === '/checkout' || location.pathname === '/user/orders';
  const isWorkerDashboard = location.pathname.startsWith('/worker/dashboard');

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      {!hideHeaderFooter && <Header />}
      <main className="flex-grow">
        <Routes>
      <Route path="/" element={<HomePage />} />
      
      {/* Worker Routes */}
      <Route path="/jobs" element={<WorkerHubPage />} />
      <Route path="/jobs/roles" element={<WorkerRolesDirectoryPage />} />
      <Route path="/jobs/iti-technicians" element={<ITINationalHubPage mode="worker" />} />
      <Route path="/jobs/urgent-hiring" element={<UrgentHiringHubPage />} />
      <Route path="/jobs/urgent-hiring/:vacancySlug" element={<UrgentVacancyRouteDispatcher />} />
      <Route path="/jobs/location/:location" element={<LocationPage />} />
      <Route path="/jobs/detail/:jobId" element={<JobDetailPage />} />
      <Route path="/jobs/:role" element={<JobRoleDispatcher />} />
      <Route path="/jobs/:role/:location" element={<RoleLocationPage />} />
      
      <Route path="/join-as-worker" element={<WorkerOnboardingPage />} />
      <Route path="/get-a-job" element={<GetAJobPage />} />
      <Route path="/workers/how-it-works" element={<WorkerHowItWorksPage />} />
      <Route path="/workers/faq" element={<WorkerFAQPage />} />

      {/* Individual Hirer Routes */}
      <Route path="/services" element={<ServicesHubPage />} />
      <Route path="/services/categories" element={<ServiceCategoryDirectoryPage />} />
      <Route path="/services/how-it-works" element={<ServiceHowItWorksPage />} />
      <Route path="/services/faq" element={<ServiceFAQPage />} />
      <Route path="/direct-contact" element={<DirectContactPage />} />
      <Route path="/services/:service" element={<ServiceDispatcher />} />
      <Route path="/services/:service/hire" element={<UCServicePage />} />
      <Route path="/services/:service/:location" element={<IndividualServiceLocationPage />} />

      {/* B2B Hire Workers Routes */}
      <Route path="/hire-workers" element={<B2BHirerHubPage />} />
      <Route path="/hire-workers/:service" element={<B2BServicePage />} />
      <Route path="/hire-workers/:service/:location" element={<B2BServiceLocationPage />} />

      {/* Contractor Route */}
      <Route path="/for-contractors" element={<ContractorPage />} />

      {/* Corporate Route */}
      <Route path="/for-companies" element={<CorporatePage />} />

      {/* Karnataka B2B Programmatic Hierarchy */}
      <Route path="/karnataka" element={<KarnatakaStateHubPage />} />
      <Route path="/karnataka/manpower/:comboSlug" element={<KarnatakaProgrammaticComboPage />} />
      <Route path="/karnataka/locations/:comboSlug" element={<KarnatakaProgrammaticComboPage />} />
      <Route path="/karnataka/services/:comboSlug" element={<KarnatakaProgrammaticComboPage />} />
      <Route path="/karnataka/guides/karnataka-minimum-wages-2026-contract-labour" element={<KarnatakaMinimumWagesPage />} />
      <Route path="/karnataka/calculators/bulk-manpower-cost" element={<BulkManpowerCostCalculator />} />

      {/* MMT ITI Skilled Workforce SEO, GEO & Lead Machine Routes */}
      <Route path="/hire-iti-technicians" element={<ITINationalHubPage mode="hirer" />} />
      <Route path="/hire/:itiSlug" element={<ITIDemandPage />} />
      <Route path="/locations/:state/iti-manpower" element={<ITIStateHubPage />} />
      <Route path="/guides/zero-brokerage-iti-technician-hiring-benchmark-2026" element={<ITIBenchmarkReportPage />} />

      {/* Shared/Supporting Routes */}
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/faq" element={<FAQPage />} />
      <Route path="/guides" element={<GuidesPage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      <Route path="/terms" element={<TermsOfServicePage />} />
      <Route path="/terms-of-service" element={<TermsOfServicePage />} />
      <Route path="/refund-cancellation" element={<RefundPolicyPage />} />
      <Route path="/grievance" element={<GrievanceRedressalPage />} />
      <Route path="/directory" element={<DirectoryPage />} />
      <Route path="/locations" element={<DirectoryPage />} />
      <Route path="/talent-database" element={<TalentDatabasePage />} />
      <Route path="/talent-database/:state/:city" element={<TalentDatabasePage />} />
      <Route path="/talent-database/:state/:city/:category" element={<TalentDatabasePage />} />
      <Route path="/checkout" element={<UCCheckoutPage />} />
      <Route path="/unlocked-experts" element={<UCUnlockedWorkersPage />} />
      <Route path="/user/orders" element={<UCOrdersPage />} />
      <Route path="/user/profile" element={<UserProfilePage />} />
      <Route path="/post-job" element={<PostJobPage />} />
      <Route path="/user/posted-jobs" element={<UserPostedJobsPage />} />
      <Route path="/get-a-job" element={<GetAJobPage />} />
      <Route path="/worker/dashboard" element={<WorkerDashboardPage />} />
    </Routes>
      </main>
      {!hideHeaderFooter && !isWorkerDashboard && <Footer />}
      {!hideHeaderFooter && !isWorkerDashboard && <FloatingContact />}
    </div>
  );
}
