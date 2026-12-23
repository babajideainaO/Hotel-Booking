import React from 'react'
import { roomsDummyData } from '../assets/assets'
import HotelCard from './HotelCard'
import Title from './Title'
import { useNavigate } from 'react-router-dom'


const FeaturedDestination = () => {


    const navigate = useNavigate();

    return (
        <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-50 py-20'>

            <Title title='Featured Destination' subTitle='Discover our handpicked selection of exceptional
            properties around the world, offering unparalled luxury and unforgetable experiences.'/>

            <div className='flex flex-wrap item-center justify-center gap-6 mt-20'>
                {roomsDummyData.slice(0, 4).map((room, index) => (
                    <HotelCard key={room._id} room={room} index={index} />
                ))}
            </div>
            <button onClick={()=>{navigate('/rooms'); scrollTo(0,0)}}
            className='px-4 py-2 mt-20 border border-gray-300 cursor-pointer rounded bg-white hover:bg-gray-50 transition-all text-sm font-medium'>
                View All Destinations
            </button>

        </div>
        
    )
}

export default FeaturedDestination
