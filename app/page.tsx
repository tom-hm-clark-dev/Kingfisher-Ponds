import Button from './components/ui/Button'
import Navbar from './components/ui/Navbar'
import Section from './components/layout/Section'

export default function Home() {
  return (
    <>
    <Navbar />
      <section className='relative flex justify-center'>
        <div className='absolute inset-0 pointer-events-none bg-linear-to-r from-heading-500/60 to-heading-500/0 -z-1'></div>
        <div className='absolute inset-0 pointer-events-none bg-linear-to-tr from-black/60 to-black/0 -z-2'></div>
        <div className='w-full min-h-128 max-w-6xl items-center flex'>
          <div className='flex flex-col w-2/3 gap-4'>
            <span className='text-bg-alt-500 uppercase tracking-widest'>Pollington, East Yorkshire</span>
            <h1 className='font-serif text-6xl font-medium text-bg-500'>Your Next Fishing Day Starts Here.</h1>
            <p className='font-serif text-bg-alt-500'>Three beautiful ponds. A well-stocked fishery. A peaceful day by the water</p>
            <div className='flex gap-4'>
              <Button url="/" text="Plan Your Visit" style="filled"></Button>
              <Button url="/" text="Explore The Ponds" style="outline" light></Button>
            </div>
          </div>
        </div>
      </section>
      <Section>
        <div className='flex flex-col w-full max-w-6xl gap-4'>
          <span className='text-accent-green-500 tracking-widest uppercase text-sm'>Welcome To Kingfisher Ponds</span>
          <h2>Everything You Need for a Great Day’s Fishing</h2>
        </div>
      </Section>
      <Section style="alt">
        <div className='flex flex-col'>
          <h2>Meet The Three Ponds</h2>
        </div>
      </Section>
    </>
  );
}
