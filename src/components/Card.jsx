import React from 'react'

const Card = ({title, image, desc, cta}) => {
    return (
        <div className="border-2 border-gray-200 rounded-xl">
            <img src={image} alt={title} className="rounded-xl h-1/2 w-full object-cover object-center" />

            <div className="px-5 my-5">
                <h3 className="text-lg text-gray-100">{title}</h3>
                <p className="text-gray-300 my-4" >{desc}...</p>
                <button className="bg-gray-100 text-base font-semibold p-2 rounded-md" >{cta}</button>
            </div>
        </div>
    )
}

export default Card