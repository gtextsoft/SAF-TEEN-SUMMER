import { Route, Routes } from 'react-router-dom'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ScrollManager from '@/components/layout/ScrollManager'
import Home from '@/pages/Home'
import Register from '@/pages/Register'
import RegistrationComplete from '@/pages/RegistrationComplete'
import NotFound from '@/pages/NotFound'

export default function App() {
  return (
    <>
      <ScrollManager />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:rounded-full focus:bg-brand-950 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          {/* Both paths land here, so either can be used as the redirect URL
              configured on the Paystack payment page. */}
          <Route path="/register/complete" element={<RegistrationComplete />} />
          <Route path="/register/success" element={<RegistrationComplete />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </>
  )
}
