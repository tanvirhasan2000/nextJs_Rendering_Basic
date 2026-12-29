import Image from 'next/image';
import React from 'react'

const FoodDetailPage=async({params})=>{
    const {foodId}=await params;
    const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods/${foodId}`);
    const dat=await res.json();
    const data=dat.data;
    const {dish_name,rating,price,origin_and_popularity,image_link}=data;
    return (
        <div>
            <h1>Food Details..{foodId}</h1>
            <div>
                <h2>{dish_name}</h2>
                <Image src={image_link} width={300} height={300}></Image>
                <h4>Price: {price}</h4>
                <h4>Rating: {rating}</h4>
                <h4>Origin: {origin_and_popularity}</h4>
            </div>
        </div>
    )
}
export default FoodDetailPage;
