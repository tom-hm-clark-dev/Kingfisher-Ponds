import Link from 'next/link'
import Button from '../ui/Button'

import Image from 'next/image'

export default function Navbar() {
  return (
    <nav className='fixed w-full z-999'>
      <div className='px-4 sm:px-8 w-full flex justify-center bg-accent-gold-500'>
        <div className='w-full sm:max-w-6xl xl:max-w-screen-2xl flex justify-between text-heading-500'>
          <div className='flex gap-4'>
            <p className=''>Facebook</p>
            <p className=''>Instagram</p>
          </div>
          <p className='text-slate-800'>Phone Number</p>
        </div>
      </div>
      <div className='px-4 sm:px-8 flex justify-center bg-heading-500/90 py-2 backdrop-blur-sm'>
        <div className='w-full sm:max-w-6xl xl:max-w-screen-2xl flex justify-between'>
          <div className='flex gap-2'>
            <Image 
            src="/images/kingfisher-logo.png"
            alt=""
            height={72}
            width={72}
            quality={100}/>
            <div className='flex flex-col gap-2 text-bg-500'>
              <h2 className='font-serif uppercase text-3xl'>Kingfisher Ponds</h2>
              <p className='uppercase tracking-widest text-sm'>Pollington, East Yorkshire</p>
            </div>
          </div>

          <ul className='flex items-center gap-4 text-bg-500 text-sm font-bold'>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/">Our Ponds</Link></li>
            <li><Link href="/">Fishing & Prices</Link></li>
            <li><Link href="/">Matches & Results</Link></li>
            <li><Link href="/">Contact Us</Link></li>
            <Button text="Plan Your Visit" url="/" style="filled"></Button>
          </ul>
        </div>
      </div>
    </nav>
  )
}