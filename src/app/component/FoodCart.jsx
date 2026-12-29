import Image from 'next/image';
import Link from 'next/link';
import React from 'react'

export const FoodCart = ({data}) => {
  const {id,dish_name,rating,image_link}=data;
  return (
    <div className="card bg-base-100  shadow-sm">
  <figure>
    <Image width={400} height={400} src={image_link}>

    </Image>
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      {dish_name}
      <div className="badge badge-secondary">NEW</div>
    </h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div className="card-actions justify-end">
      <div className="badge badge-outline">Fashion</div>
     
      <Link href={`/menu/${id}`}> <div className="badge badge-outline">Show Details</div></Link>
    </div>
  </div>
</div>
  )
}