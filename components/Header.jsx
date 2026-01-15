import React from 'react'
import Link from 'next/link'
import MobileNav from './MobileNav'

import { Nav } from './Nav'


export const Header = () => {
    return (
        <header className='py-8 xl:py-12 text-white sticky top-0 z-50 bg-primary/80 backdrop-blur-md supports-[backdrop-filter]:bg-primary/60'>
            <div className='container mx-auto flex justify-between items-center'>
                <Link href="/">
                    <h1 className='text-4xl font-semibold'>
                        Pradyumna <span className='text-accent'>.</span>
                    </h1>
                </Link>
                <div className='hidden xl:flex items-center gap-8'>
                    <Nav />


                </div>
                <div className='xl:hidden'>
                    <MobileNav />
                </div>
            </div>
        </header>
    )
}
