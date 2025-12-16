import React from 'react'
import Navbar from '../components/Commun/Navbar';
import Footer from '../components/Commun/Footer';
import { Outlet } from 'react-router-dom';

 const Layout = () => {
  return (
       <div >
      <Navbar />
      <main>
      <Outlet/>
      </main>
      <Footer />
    </div>
  )
}
export default Layout;
