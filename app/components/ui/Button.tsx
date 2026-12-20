import Link from "next/link";

interface ButtonProps {
  text: string;
  url: string;
  style: string;
  light?: boolean;
}

export default function Button({ text, url, style, light }: ButtonProps) {
  if (style === "filled") {
    return <Link className="text-sm w-fit font-bold flex px-5 py-2 border border-accent-gold-500 rounded-full bg-accent-gold-500 text-heading-500" href={url}>{text}</Link>;
  } else if (style === "outline") {
    return <Link className={`text-sm w-fit font-bold flex px-5 py-2 border rounded-full ${light ? "text-bg-500 border-bg-500" : "text-heading-500 border-heading-500"}`} href={url}>{text}</Link>;
  }
}
