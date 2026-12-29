import React from 'react'
import { FoodCart } from '../component/FoodCart';
// /top-foods
const MenuPage=async()=> {
    const res =await fetch("https://phi-lab-server.vercel.app/api/v1/lab/foods");
    const dat=await res.json();
    const data =dat.data;
    
  return (
    <div>
      <h2>Menu Page</h2>
      <div className='grid grid-cols-3 gap-4'>
        {
          data.map(food=><FoodCart key={food.id} data={food}></FoodCart>)
        }
      </div>
    </div>
  )
}
export default MenuPage;
