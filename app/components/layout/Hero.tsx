import Row from "../layout/Row";
import Button from "../ui/Button";

import { ReactNode } from "react";
import Image from "next/image";

interface HeroProps {
  backgroundImage?: string;
  children?: ReactNode;
  subtitle?: string;
  heading: string;
  body: string;
}

export default function Hero({
  backgroundImage,
  children,
  subtitle,
  heading,
  body,
}: HeroProps) {
  return (
    <section className="relative flex justify-center pt-[100px]">
      <Image
        src="/images/hero-home.png"
        alt=""
        sizes="100vw"
        fill
        className="-z-2 object-cover object-center pointer-events-none"
      />
      <div className="absolute inset-0 pointer-events-none bg-linear-to-r from-heading-500/60 to-heading-500/40 sm:to-heading-500/0 -z-1"></div>
      <div className="absolute inset-0 pointer-events-none bg-linear-to-tr from-black/60 to-black/40 sm:to-black/0 -z-2"></div>
      <Row>
        <div className="py-20 flex flex-col sm:w-1/2 gap-4">
          <span className="text-bg-alt-500 uppercase tracking-widest">
            {subtitle}
          </span>
          <h1 className="font-serif text-6xl font-medium text-bg-500">
            {heading}
          </h1>
          <p className="font-serif text-bg-alt-500">{body}</p>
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
  );
}
