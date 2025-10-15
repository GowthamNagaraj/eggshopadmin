"use client"
import Link from 'next/link';
import React, { useState } from 'react'
import { FaHouse } from "react-icons/fa6";
import { FaBoxArchive } from "react-icons/fa6";
import { FaCartArrowDown } from "react-icons/fa6";
import { FaFutbol } from "react-icons/fa6";
import { FaChevronDown } from "react-icons/fa6";
import { FaChevronUp } from "react-icons/fa6";

const BottomNav = () => {
    const lists = [
        { id: 1,link: '/', name: "Home", icon: <FaHouse size={20} /> },
        { id: 2,link: '/products', name: "Products", icon: <FaBoxArchive size={20} /> },
        { id: 3,link: '/orders', name: "Orders", icon: <FaCartArrowDown size={20} /> },
        { id: 4,link: '/settings', name: "Settings", icon: <FaFutbol size={20} /> },
    ]

    const [isToggle, setIsToggle] = useState(false)

    function handleToggle() {
        if(isToggle){
            setIsToggle(false)
        }else{
            setIsToggle(true)
        }
    }
    return (
        <div className='min-w-full fixed bottom-0 left-0 bg-amber-100 dark:bg-amber-900 flex items-center justify-center gap-4 p-4'>
            {/* desktopview */}
            <section className='hidden md:flex items-center justify-center gap-10 w-full'>
                <ul className='flex items-center justify-center gap-4'>
                    {lists.map((list) => (
                        <li key={list.id} className='flex items-center justify-center gap-2 text-gray-800 dark:text-gray-200 hover:text-amber-600 dark:hover:text-amber-400 cursor-pointer'>
                            {list.icon} {list.name}
                        </li>
                    ))}
                </ul>
            </section>
            {/* mobileview */}
            <section className='md:hidden flex flex-col items-center justify-center gap-4 p-2 w-full relative'>
                    <button type='button' className='absolute top-0 right-0 transition-all duration-100' onClick={handleToggle}> {isToggle ? <FaChevronDown /> : <FaChevronUp />} </button>
                <ul className='flex flex-col items-start justify-center gap-4 transition-none duration-100' hidden={!isToggle}>
                    {lists.map((list) => (
                        <Link href={list.link}><li key={list.id} className='flex  items-center justify-center gap-2 text-gray-800 dark:text-gray-200 hover:text-amber-600 dark:hover:text-amber-400 cursor-pointer'>
                            {list.icon} {list.name}
                        </li>
                        </Link>
                    ))}
                </ul>
            </section>
        </div>
    )
}

export default BottomNav
