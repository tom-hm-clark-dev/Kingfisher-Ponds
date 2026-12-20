import { ReactNode } from "react";

interface RowProps {
  children: ReactNode;
  centered?: boolean;
}

export default function Row( {children, centered}: RowProps ) {
  return (
      <div className={`px-4 sm:px-8 w-full sm:max-w-6xl xl:max-w-screen-2xl flex gap-4
      ${centered ? "justify-center flex-col" : "flex-row"}`}>
        {children}
      </div>
    )
}