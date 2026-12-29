'use client'
import React, { use } from 'react'

export const SearchFood = ({foodPromise}) => {
  // const res = await fetch('https://phi-lab-server.vercel.app/api/v1/lab/foods/top-foods');
  // const dat = await res.json();
  // const data = dat.data;
  const foods = use(foodPromise);
  
  return (
    <div>
      <h2>Top Foods: {foods.length}</h2>
    </div>
  )
}
