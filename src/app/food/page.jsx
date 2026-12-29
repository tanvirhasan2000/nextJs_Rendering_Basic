
import React, { Suspense, useEffect, useState } from 'react'
import { SearchFood } from '../component/SearchFood'


// option 1 : to write promise 
const FoodPromise =async()=>{
   const res = await fetch('https://phi-lab-server.vercel.app/api/v1/lab/foods/top-foods');
  const dat = await res.json();
  const data = dat.data;
  return data ; 
}
// option 2 : to write promise 

const  FoodPage=()=> {
  const [foods,setFoods]=useState([]);
  // useEffect(()=>{
  //   fetch('URL')
  //   .then(res=>res.json())
  //   .then(data=>serFoods(data.data))
  // },[])
  return (
    <div>
      <Suspense fallback={<div>Loading....</div>}>

      <SearchFood foodPromise = {FoodPromise()}></SearchFood>
      </Suspense>
    </div>
  )
}

export default FoodPage