"use client"

import Link from "next/link"
import { Transition } from "../Transition"
import { dataProperties } from "./Properties.data"

export function Properties() {
  return (
    <Transition className="px-4 my-8 md:py-32 md:px-40">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
       {dataProperties.map(({ id, location, price, bedrooms, bathroom, image, star, meters}) =>(
        <Link key={id} href={`/properties/${id}`}
        className="shadow-light hover:shadown-xl rounded-2xl transition-all duration-300 cursor-pointer">
            <div className="relative -z-[1]">
            <div className="relative">
            <div className="absolute flex items-center px-2 py-1 rounded-lg bg-slate-50 top-2 right-2 text-secondary"></div>
            </div>
             
            </div>
          </Link>
       ))}
      </div>
    </Transition>
  )
}
