import React from 'react'
import useDebounce from '../hooks/useDebounce'


export default function SearchBar({ value, onChange, loading }){
const debounced = useDebounce(value, 300)


return (
<div className="flex items-center gap-3">
<input
value={value}
onChange={e=>onChange(e.target.value)}
placeholder="Buscar jugador o equipo..."
className="w-full rounded-lg p-3 bg-slate-700/40 placeholder:text-slate-300"
/>
<div className="w-28 text-right text-sm text-slate-300">{loading? 'Buscando...' : debounced ? `"${debounced}"` : 'Escribe para buscar'}</div>
</div>
)
}

