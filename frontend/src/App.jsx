import { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Services from './components/Services'
import Plans from './components/Plans'
import About from './components/About'
import HowItWorks from './components/HowItWorks'
import TrustSection from './components/TrustSection'
import FinalCTA from './components/FinalCTA'
import ScrollProgress from './components/ScrollProgress'
import Footer from './components/Footer'
import Login from './pages/Login'
import Signup from './pages/Signup'
import { AboutPage, ServicesPage } from './pages/PublicPage'
import ErrorBoundary from './components/ErrorBoundary'
import RequireAuth from './components/RequireAuth'
import CursorGlow from './components/CursorGlow'
import { LuxoraChatbot } from './chatbot/components/LuxoraChatbot'
import { accountPaths, publicPages } from './siteRoutes.mjs'
import './App.css'

const ProviderRegister = lazy(() => import('./pages/ProviderRegister'))
const CustomerDashboard = lazy(() => import('./pages/CustomerDashboard'))
const CustomerCustomRequests = lazy(() => import('./pages/CustomerCustomRequests'))
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'))
const ProviderDashboard = lazy(() => import('./pages/ProviderDashboard'))
const BookService = lazy(() => import('./pages/BookService'))
const Reviews = lazy(() => import('./pages/Reviews'))
const ResetPassword = lazy(() => import('./pages/ResetPassword'))
const VerifyEmail = lazy(() => import('./pages/VerifyEmail'))

const PageLoader = () => (
  <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ width: '40px', height: '40px', border: '3px solid rgba(201,168,76,0.2)', borderTop: '3px solid #c9a84c', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
  </div>
)

// Main landing page layout
const HomePage = () => (
  <>
    <ScrollProgress />
    <Navbar />
    <main className="v2-home-main">
      <Hero />
      <Services />
      <Stats />
      <TrustSection />
      <Plans />
      <HowItWorks />
      <About />
      <FinalCTA />
    </main>
    <Footer />
  </>
)

const ChatbotRouteGate = () => {
  const { pathname } = useLocation()
  const route = pathname.replace(/\/+$/, '') || '/'
  return route === '/' || route === '/customer-dashboard' ? <LuxoraChatbot /> : null
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CursorGlow />
      <div className="app">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path={publicPages.home.path} element={<HomePage />} />
            <Route path={publicPages.about.path} element={<AboutPage />} />
            <Route path={publicPages.services.path} element={<ServicesPage />} />
            <Route path={publicPages.providerRegister.path} element={<ProviderRegister />} />
            <Route path={accountPaths.login} element={<Login />} />
            <Route path={accountPaths.signup} element={<Signup />} />
            <Route path={accountPaths.customerDashboard} element={<RequireAuth allow={['CUSTOMER']}><ErrorBoundary><CustomerDashboard /></ErrorBoundary></RequireAuth>} />
            <Route path={accountPaths.customerRequests} element={<RequireAuth allow={['CUSTOMER']}><ErrorBoundary><CustomerCustomRequests /></ErrorBoundary></RequireAuth>} />
            <Route path={accountPaths.adminDashboard} element={<RequireAuth allow={['ADMIN']}><ErrorBoundary><AdminDashboard /></ErrorBoundary></RequireAuth>} />
            <Route path={accountPaths.providerDashboard} element={<RequireAuth allow={['PROVIDER']}><ErrorBoundary><ProviderDashboard /></ErrorBoundary></RequireAuth>} />
            <Route path={accountPaths.bookService} element={<RequireAuth allow={['CUSTOMER']}><ErrorBoundary><BookService /></ErrorBoundary></RequireAuth>} />
            <Route path={accountPaths.reviews} element={<RequireAuth allow={['CUSTOMER']}><ErrorBoundary><Reviews /></ErrorBoundary></RequireAuth>} />
            <Route path={accountPaths.resetPassword} element={<ResetPassword />} />
            <Route path={accountPaths.verifyEmail} element={<VerifyEmail />} />
          </Routes>
        </Suspense>
        <ChatbotRouteGate />
      </div>
    </MotionConfig>
  )
}

export default App
