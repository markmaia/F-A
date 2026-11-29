import type { ReactNode } from 'react'
import Navbar3D from '../components/Navbar3D'
import Footer from '../components/Footer'
import WhatsAppFloat from '../components/WhatsAppFloat'

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar3D />
      {children}
      <Footer />
      <WhatsAppFloat />
    </>
  )
}