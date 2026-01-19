import { FaRegPaperPlane } from "react-icons/fa"
import { Transition } from "../Transition"

export function JoinCommunity() {
    return (
        <Transition className="grid items-center px-4 py-8 md: py-44 md:pd-36 md:grid-cols-2 bg-secondary">
         <h3 className="max-w-lg text-4xl font-semibol text-white ">Únete a nuestra comunidad para enterarte de todo </h3>
         <div className="mx-auti mt-5 md: mx-auto">
           <button  className="flex items-center justify-center py-5 text-white transition-all duration-100 bg-black rounded-lg px-7 w-fit hover:bg-black/70">
           <FaRegPaperPlane/>
           <span className="ml-3">Únete a la comunidad</span>
           </button>    
        </div>    
         
        </Transition>
    )
}
