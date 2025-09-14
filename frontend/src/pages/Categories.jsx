import React from 'react'
import { Link } from 'react-router-dom';

const Categories = () => {
    const cat = [
        {
            name:"Comedy",
            color:"bg-purple-200",
            to:"/categories/comedy",
            img: "https://thumbs.dreamstime.com/b/comedy-neon-sign-brick-wall-background-54628640.jpg?w=768",
        },
        {
            name:"Business",
            color:"bg-green-200",
            to:"/categories/business",
            img: "https://wallpaperaccess.com/full/643457.jpg",
        },
        {
            name:"Education",
            color:"bg-red-200",
            to:"/categories/education",
            img: "https://www.pixelstalk.net/wp-content/uploads/2016/11/Education-Wallpapers-HD-For-Desktop.jpg",
        },
        {
            name:"Hobbies",
            color:"bg-zinc-200",
            to:"/categories/hobbies",
            img: "http://sgcareerguru.com/wp-content/uploads/2018/12/Happy-Hobbies-15-Leisure-Activities-to-Make-You-Smile-MainPhoto.jpg",
        },
        {
            name:"Government",
            color:"bg-indigo-200",
            to:"/categories/government",
            img: "https://images.pexels.com/photos/3881113/pexels-photo-3881113.jpeg",
        },
    ];
  return (
    <div className='h-screen lg:h-[78vh] '>
        <div className='px-4 lg:px-12 py-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
            {cat.map((items, i) => 
            <Link to=
            {items.to} key={i} 
            className={`rounded px-8 py-4 text-xl font-semibold ${items.color} hover:scale-105 shadow-xl transition-all duration-300 relative h-[22vh] overflow-hidden`}
            >
                <div>{items.name}</div>
                <div className='w-[100%] flex items-center justify-end absolute -bottom-2 -right-2'>
                    <img src={items.img} alt={items.name}
                    className='rounded rotate-12 h-[15vh] md:h-[17vh] lg:h-[18vh]' />
                </div>
            </Link>)}
        </div>
    </div>
  )
};

export default Categories;