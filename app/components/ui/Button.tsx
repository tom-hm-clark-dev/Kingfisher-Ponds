import Link from 'next/link'

interface ButtonProps {
    text: string,
    url: string,
    style: string
}

export default function Button({text, url, style}: ButtonProps) {
    return (
        <Link href={url}>
            {text}
        </Link>
    )

}