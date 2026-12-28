'use client'
import React, { useState } from 'react'

export default function Counter() {
    const [count,setCount]=useState(0);
    const handleIncreast=()=>{
        console.log('increase button clicked ..');
        setCount(count+1);

    }
    return (
        <div>
            <h2 className="text-4xl font-bold mb-4">
                Counter: {count}
            </h2>
            <button onClick={handleIncreast} className='bg-blue-500 hover:bg-blue-700 text-white font-bold py- px-4 rounded'>Increase</button>

        </div>
    )
}
