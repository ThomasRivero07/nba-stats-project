import React, { useState, useEffect } from 'react'


export default function PlayerCard({ player, onOpen, onCompare }){
const [fav, setFav] = useState(false)


useEffect(()=>{
const favs = JSON.parse(localStorage.getItem('nba:favs')||'[]')
setFav(favs.includes(player.id))
},[player.id])


function toggleFav(){
const favs = JSON.parse(localStorage.getItem('nba:favs')||'[]')
if(favs.includes(player.id)){
const next = favs.filter(id=>id!==player.id)
localStorage.setItem('nba:favs', JSON.stringify(next))
setFav(false)
}else{
favs.push(player.id)
localStorage.setItem('nba:favs', JSON.stringify(favs))
setFav(true)
}
}


return (
<div className="p-3 rounded-xl bg-slate-800/60">
<div className="flex items-start justify-between">
<div>
<div className="font-semibold">{player.first_name} {player.last_name}</div>
<div className="text-sm text-slate-400">{player.team.full_name} • {player.position || '—'}</div>
</div>
<div className="flex gap-2">
<button onClick={toggleFav} className="px-2 py-1 rounded-md bg-slate-700/40">{fav? '★' : '☆'}</button>
<button onClick={onCompare} className="px-2 py-1 rounded-md bg-slate-700/40">Compare</button>
<button onClick={onOpen} className="px-2 py-1 rounded-md bg-blue-600/80">Open</button>
</div>
</div>
</div>
)
}