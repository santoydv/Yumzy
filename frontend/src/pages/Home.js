import React, { useContext } from 'react'
import Header from '../components/Header'
import ExploreMenu from '../components/ExploreMenu'
import { useState } from 'react'
import FoodDisplay from '../components/FoodDisplay'
import MobileApp from '../components/MobileApp'
import Chatbot from '../components/Chatbot'
import { StoreContext } from '../context/StoreContext'

const Home = () => {
  const [category, setCategory] = useState('All');
  const { isLoggedIn } = useContext(StoreContext);

  return (
    <div className='max-w-[1280px] mx-auto relative'>
      <Header/>
      <ExploreMenu category={category} setCategory={setCategory}/>
      <FoodDisplay category={category}/>
      <MobileApp/>
      {isLoggedIn && <Chatbot />}
    </div>
  )
}

export default Home