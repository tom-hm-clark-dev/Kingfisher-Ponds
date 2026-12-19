import { ReactNode } from "react"

interface SectionProps {
  style?: string,
  children: ReactNode
}

export default function Section({style, children}: SectionProps) {
  return (
    <section className={`flex justify-center py-16 ${style === "alt" ? "bg-bg-alt-500" : "bg-bg-500"}`}>
      {children}
    </section>
  )
}