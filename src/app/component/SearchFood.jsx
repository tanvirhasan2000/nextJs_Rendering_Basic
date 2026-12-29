
import React from 'react'

export const SearchFood = async() => {
  const res = await fetch('https://phi-lab-server.vercel.app/api/v1/lab/foods/top-foods');
  const dat = await res.json();
  const data = dat.data;
  
  return (
    <div>
      <h2>Top Foods: {data.length}</h2>
    </div>
  )
}
