import { LiaYoutube, LiaInstagram, LiaLinkedinIn, LiaPinterestP } from 'react-icons/lia'
import { dataFooter } from './Footer.data'
import Link from 'next/link'

export function Footer() {
    return (
        <div className="px-4 py-8 bg-black/90 md:py-40 md:px-36 text-white">
      <div className="grid gap-8 grid-cols-2 md:grid-cols-[1fr,1fr,1fr,400px]">
        {dataFooter.map(({ id, links }) => (
          <div key={id}>
            {links.map(({ id, name, link }) => (
              <Link
                key={id}
                href={link}
                className="block mb-5"
              >
                {name}
              </Link>
            ))}
          </div>
        ))}

        <div className="md:text-right">
          <h4 className="mb-6 text-xl font-semibold">DꙨMꙨS</h4>
          <p>Calle 98</p>
          <p>Colombia, Bogota</p>

          <div className="flex gap-4 mt-5 md:justify-end">
            <LiaInstagram className="text-3xl cursor-pointer" />
            <LiaLinkedinIn className="text-3xl cursor-pointer" />
            <LiaPinterestP className="text-3xl cursor-pointer" />
            <LiaYoutube className="text-3xl cursor-pointer" />
          </div>
        </div>
      </div>
    </div>
    )
}
