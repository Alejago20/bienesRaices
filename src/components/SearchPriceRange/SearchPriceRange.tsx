import { useState } from "react";
import { GrFormDown, GrTag, GrFormUp } from "react-icons/gr";

export function SearchPriceRange() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative mb-2 md:mb-0 flex items-center gap-4 border-[1px] rounded-lg px-3 py-2 justify-between cursor-pointer"
      onClick={() => setIsOpen(!isOpen)}
    >
      <GrTag />

      <div>
        <p>Rango de Precio</p>
        <p className="text-xs">Selecciona tu Rango de precios</p>
      </div>

      {isOpen ? <GrFormUp /> : <GrFormDown />}

      {isOpen && (
        <div className="absolute top-[70px] bg-white z-50 p-4 rounded-lg shadown-light w-[230px] left-0">
          {/* Aquí va el contenido que se despliega cuando isOpen es true */}
          <p>$100.000.000 - $200.000.000</p>
          <p>$300.000.000 - $500.000.000</p>
          <p>$500.000.000 - $800.000.000</p>
          <p>Más de $800.000.000</p>
        </div>
      )}
    </div>
  );
}
