import Hero from "../layout/Hero";
import Button from "./Button";
import Row from "../layout/Row";

import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full flex flex-col justify-center">
      <section className="relative w-full flex justify-center py-20">
        <Image
          src="/images/hero-footer.png"
          alt=""
          fill
          className="object-cover object-center -z-3"
        />
        <div className="absolute inset-0 pointer-events-none bg-linear-to-r from-heading-500/60 to-heading-500/40 sm:to-heading-500/0 -z-1"></div>
        <div className="absolute inset-0 pointer-events-none bg-linear-to-tr from-black/60 to-black/40 sm:to-black/0 -z-2"></div>
        <Row>
          <div className=" flex flex-col sm:w-1/2 gap-4">
            <h2 className="font-serif text-4xl font-medium text-bg-500">
              Book Your Next Fishing Day
            </h2>
            <p className="font-serif text-bg-alt-500">
              Choose your pond, secure your day ticket and get ready to cast off
              at Kingfisher Ponds. With three unique ponds and 74 pegs to choose
              from, your next great catch is waiting.
            </p>
            <div className="flex gap-4">
              <Button url="/" text="Plan Your Visit" style="filled"></Button>
              <Button
                url="/"
                text="Explore The Ponds"
                style="outline"
                light
              ></Button>
            </div>
          </div>
        </Row>
      </section>
      <section className="w-full flex flex-col items-center justify-center pt-16 pb-2">
        <Row>
          <div className="w-full sm:max-w-6xl xl:max-w-screen-2xl grid grid-cols-1 sm:grid-cols-4 gap-8  ">
            <div className="flex flex-col justify-start items-start font-serif">
              <div className="flex gap-2 mb-2">
                <Image
                  src="/images/kingfisher-logo.png"
                  alt=""
                  height={32}
                  width={32}
                  quality={100}
                />
                <div className="flex flex-col gap-2 text-heading-500">
                  <h2 className="font-serif uppercase text-2xl">
                    Kingfisher Ponds
                  </h2>
                  <p className="font-sans uppercase tracking-widest text-xs">
                    Pollington, East Yorkshire
                  </p>
                </div>
              </div>
              <p className="text-sm text-text-500">
                We are a family run business specialising in coarse fishing for
                club matches and pleasure fishing.
              </p>
              <h3 className="mt-4 text-2xl mb-2">Opening Hours</h3>
              <p className="text-sm text-text-500">Monday: CLOSED</p>
              <p className="text-sm text-text-500">
                Tuesday - Sunday: 7:30am - 8pm
              </p>
            </div>
            <div className="gap-2 flex flex-col justify-start items-start font-serif">
              <h3 className="text-2xl">Find Us</h3>
              <p className="text-sm text-text-500">
                Kingfisher Ponds, Balne Croft Lane, Pollington, DN14 0EY
              </p>
              <p className="text-sm text-text-500">01405 785206</p>
              <p className="text-sm text-text-500">07356 275635</p>
              <p className="text-sm text-text-500">info@kingfisherponds.uk</p>
              <p className="text-sm text-text-500">Facebook</p>
              <p className="text-sm text-text-500">Instagram</p>
            </div>
            <div className="flex flex-col justify-start items-start font-serif gap-2">
              <h3 className="text-2xl">Navigation</h3>
              <p className="text-sm text-text-500">Home</p>
              <p className="text-sm text-text-500">Our Ponds</p>
              <p className="text-sm text-text-500">Fishing & Prices</p>
              <p className="text-sm text-text-500">Matches & Results</p>
              <p className="text-sm text-text-500">Plan Your Visit</p>
            </div>
            <div className="flex flex-col justify-start items-start font-serif gap-2">
              <h3 className="text-2xl">Policies</h3>
              <p className="text-sm text-text-500">Terms & Conditions</p>
              <p className="text-sm text-text-500">Privacy Policy</p>
              <p className="text-sm text-text-500">Cookie Policy</p>
            </div>
          </div>
        </Row>
        <div className="w-full max-w-6xl font-serif flex flex-col items-center pt-16 gap-2">
          <p className="text-sm text-text-500">© Kingfisher Ponds 2026. All Rights Reserved.</p>
          <p className="text-xs text-text-500">Website designed and built by Tom Clark</p>
        </div>
      </section>
    </footer>
  );
}