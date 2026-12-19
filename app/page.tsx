import Button from './components/ui/Button'

export default function Home() {
  return (
    <section className='flex justify-center'>
      <div className='w-full min-h-128 max-w-6xl items-center flex'>
        <div className='flex flex-col w-2/3 gap-4'>
          <span className='uppercase tracking-widest'>Pollington, East Yorkshire</span>
          <h1 className='text-6xl'>Your Next Fishing Day Starts Here.</h1>
          <p>Three beautiful ponds. A well-stocked fishery. A peaceful day by the water</p>
          <div className='flex gap-4'>
            <Button url="/" text="Plan Your Visit" style=""></Button>
            <Button url="/" text="Explore The Ponds" style=""></Button>
          </div>
        </div>

      </div>
    </section>
  );
}
