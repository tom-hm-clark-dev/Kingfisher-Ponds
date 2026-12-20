export default function Footer() {
  return (
    <footer className="w-full flex flex-col justify-center">
      <section className="w-full flex justify-center py-16">
        <div className="flex flex-col w-2/3 sm:max-w-6xl xl:max-w-screen-2xl gap-4">
          <h2>Book Your Next Fishing Day</h2>
          <p>Choose your pond, secure your day ticket and get ready to cast off at Kingfisher Ponds. With three unique ponds and 74 pegs to choose from, your next great catch is waiting.</p>
        </div>
      </section>
      <section className="w-full flex flex-col items-center justify-center py-16">
        <div className="w-full sm:max-w-6xl xl:max-w-screen-2xl grid grid-cols-4">
          <div className="flex flex-col justify-start items-start font-serif">
            <h2>Kingfisher Ponds</h2>
            <p>Pollington, East Yorkshire</p>
            <p>We are a family run business specialising in coarse fishing for club matches and pleasure fishing.</p>
            
            <h3>Opening Hours</h3>
            <p>Monday: CLOSED</p>
            <p>Tuesday - Sunday: 7:30am - 8pm</p>
          </div>
          <div className="flex flex-col justify-start items-start font-serif">       
            <h3>Find Us</h3>
            <p>Kingfisher Ponds, Balne Croft Lane, Pollington, DN14 0EY</p>
            <p>01405 785206</p>
            <p>07356 275635</p>
            <p>info@kingfisherponds.uk</p>
            <p>Facebook</p>
            <p>Instagram</p>
          </div>
          <div className="flex flex-col justify-start items-start font-serif">       
            <h3>Navigation</h3>
            <p>Home</p>
            <p>Our Ponds</p>
            <p>Fishing & Prices</p>
            <p>Matches & Results</p>
            <p>Plan Your Visit</p>
          </div>
          <div className="flex flex-col justify-start items-start font-serif">       
            <h3>Policies</h3>
            <p>Terms & Conditions</p>
            <p>Privacy Policy</p>
            <p>Cookie Policy</p>
          </div>
        </div>  
        <div className="w-full max-w-6xl font-serif flex flex-col items-center">
          <p>© Kingfisher Ponds 2026. All Rights Reserved.</p>
        </div>      
      </section>
    </footer>
  )
}