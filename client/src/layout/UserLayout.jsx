import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
const userLayout = () => {
  return (
    <>
   <Header/>
    <Outlet/>
    </>
  )
}

export default userLayout
