import Button from './components/ui/Button'
import Navbar from './components/ui/Navbar'
import Hero from './components/layout/Hero'
import Section from './components/layout/Section'
import Row from './components/layout/Row'

import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <>
    <Navbar />
    <Hero 
    subtitle='Pollington, East Yorkshire' 
    heading='Your Next Fishing Day Starts Here.' 
    body='Three beautiful ponds. A well-stocked fishery. A peaceful day by the water.'
    backgroundImage='/images/hero-home.png'
    />
      <Section>
        <Row>
          <div className='w-full flex flex-col'>
            <span className='pb-2 text-accent-green-500 tracking-widest uppercase text-sm'>Welcome To Kingfisher Ponds</span>
            <h2 className='pb-4 font-serif text-4xl text-heading-500 font-medium'>Everything You Need for a Great Day’s Fishing</h2>
            <p className='pb-4 font-medium font-serif text-text-500'>Whether you’re here for a quiet day of fishing or a competitive match, discover a fishery with space to relax and plenty to catch.</p>
            <div className='flex gap-16 py-2 pb-4'>
              <div className='relative flex justify-center items-center w-32 h-32 border border-2 border-accent-gold-500 rounded-full'>
                <h3 className='font-serif text-heading-500 text-6xl font-medium'>3</h3>
                <div className='absolute w-full flex justify-center py-1 -bottom-1 bg-bg-500'>
                  <p className='uppercase font-serif text-heading-500 tracking-wider whitespace-nowrap'>Unique Ponds</p>
                </div>
              </div>
              <div className='relative flex justify-center items-center w-32 h-32 border border-2 border-accent-gold-500 rounded-full'>
                <h3 className='font-serif text-heading-500 text-6xl font-medium'>73</h3>
                <div className='absolute w-full flex justify-center py-1 -bottom-1 bg-bg-500'>
                  <p className='uppercase font-serif text-heading-500 tracking-wider whitespace-nowrap'>Fishing Pegs</p>
                </div>
              </div>
              <div className='relative flex justify-center items-center w-32 h-32 border border-2 border-accent-gold-500 rounded-full'>
                <h3 className='font-serif text-heading-500 text-6xl font-medium'>£9</h3>
                <div className='absolute w-full flex justify-center py-1 -bottom-1 bg-bg-500'>
                  <p className='uppercase font-serif text-heading-500 tracking-wider whitespace-nowrap'>Adult Day Ticket</p>
                </div>
              </div>
            </div>
            <Button text='Our Three Ponds' url='/' style='outline'></Button>
          </div>
          <div className='w-full flex flex-col gap-4'>
            <div className='w-full h-full rounded-2xl border'></div>
          </div>
        </Row>
      </Section>
      <Section style="alt">
        <Row centered>
          <div className='flex flex-col items-center'>
            <span className='pb-2 text-accent-green-500 tracking-widest uppercase text-sm'>Our Ponds</span>
            <h2 className='pb-4 font-serif text-4xl text-heading-500 font-medium'>Meet The Three Ponds</h2>
          </div>
          <div className='grid grid-cols-3 gap-4'>
            <Link href="/" className='p-6 relative w-full aspect-3/2  flex flex-col justify-end gap-2 rounded-xl overflow-hidden'>
              <Image
              src="/images/hero-home.png"
              alt=""
              sizes="100vw"
              fill
              className='object-cover object-center'
              />
              <div className='absolute inset-0 pointer-events-none bg-linear-to-t from-heading-500 to-heading/0 to-60% -z-0'></div>
              <div className='absolute inset-0 pointer-events-none bg-linear-to-t from-black/60 to-black/0 to-60% -z-1'></div>
              <div className='flex gap-4 z-1'>
                <h3 className='font-serif text-3xl font-medium text-bg-alt-500'>Deer Pond</h3>
                <span className='bg-accent-green-500/70 flex justify-center w-fit px-4 py-2 rounded-full text-bg-alt-500 font-serif'>24 pegs</span>
              </div>
              <p className='font-serif text-bg-alt-500 z-1 font-medium'>The oldest pond, with a great mix of carp, tench, bream, perch, chub and barbel.</p>
              <p className='text-bg-alt-500 z-1 font-medium'>View details</p>
            </Link>
            <Link href="/" className='p-6 relative w-full aspect-3/2 flex flex-col justify-end gap-2 rounded-xl overflow-hidden '>
              <Image
              src="/images/hero-home.png"
              alt=""
              sizes="100vw"
              fill
              className='object-cover object-center'
              />
              <div className='absolute inset-0 pointer-events-none bg-linear-to-t from-heading-500 to-heading/0 to-60% -z-0'></div>
              <div className='absolute inset-0 pointer-events-none bg-linear-to-t from-black/60 to-black/0 to-60% -z-1'></div>
              <div className='flex gap-4 z-1'>
                <h3 className='font-serif text-3xl font-medium text-bg-alt-500'>Fox Pond</h3>
                <span className='bg-accent-green-500/70 flex justify-center w-fit px-4 py-2 rounded-full text-bg-alt-500 font-serif'>16 pegs</span>
              </div>
              <p className='font-serif text-bg-alt-500 z-1 font-medium'>The oldest pond, with a great mix of carp, tench, bream, perch, chub and barbel.</p>
              <p className='text-bg-alt-500 z-1 font-medium'>View details</p>
            </Link>
            <Link href="/" className='p-6 relative w-full aspect-3/2 flex flex-col justify-end gap-2 rounded-xl overflow-hidden '>
              <Image
              src="/images/hero-home.png"
              alt=""
              sizes="100vw"
              fill
              className='object-cover object-center'
              />
              <div className='absolute inset-0 pointer-events-none bg-linear-to-t from-heading-500 to-heading/0 to-60% -z-0'></div>
              <div className='absolute inset-0 pointer-events-none bg-linear-to-t from-black/60 to-black/0 to-60% -z-1'></div>
              <div className='flex gap-4 z-1'>
                <h3 className='font-serif text-3xl font-medium text-bg-alt-500'>Hawk Pond</h3>
                <span className='bg-accent-green-500/70 flex justify-center w-fit px-4 py-2 rounded-full text-bg-alt-500 font-serif'>33 pegs</span>
              </div>
              <p className='font-serif text-bg-alt-500 z-1 font-medium'>The oldest pond, with a great mix of carp, tench, bream, perch, chub and barbel.</p>
              <p className='text-bg-alt-500 z-1 font-medium'>View details</p>
            </Link>
          </div>
        </Row>
      </Section>
      <Section>
        <Row centered>
          <div className='flex flex-col items-center'>
            <span className='pb-2 text-accent-green-500 tracking-widest uppercase text-sm'>What You Can Catch</span>
            <h2 className='pb-4 font-serif text-4xl text-heading-500 font-medium'>Quality Fish All Year Round</h2>
          </div>
        </Row>
      </Section>
      <Section style='alt'>
        <Row>
          <div className='w-full flex flex-col'>
            <span className='pb-2 text-accent-green-500 tracking-widest uppercase text-sm'>Matches & Results</span>
            <h2 className='pb-4 font-serif text-4xl text-heading-500 font-medium'>Matches, Results and Club Matches</h2>
            <p className='pb-4 font-medium font-serif text-text-500'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus hendrerit, metus id accumsan condimentum, quam eros accumsan eros, at tempor turpis purus vel risus. </p>
            <div className='flex gap-4'>
              <Button 
              url='/' 
              text="Upcoming Matches" 
              style="filled" 
              />
              <Button 
              url="/"
              text="Past Results"
              style="outline"
              />
            </div>
          </div>
          <div className='w-full flex flex-col gap-4'>
            <div className='w-full h-full rounded-2xl border'></div>
          </div>
        </Row>
      </Section>
    </>
  );
}
