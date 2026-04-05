import { useState } from "react"
import { restaurants } from "./data/restaurants"
import RestaurantList from "./components/RestaurantList"
import Map from "./components/Map"
import DetailPanel from "./components/DetailPanel"

function App() {
  const [selected, setSelected] = useState(null)

  return (
    <div className="h-screen flex flex-col bg-white text-stone-800 overflow-hidden">
      {/* Header */}
      <header className="shrink-0 flex items-center gap-3 px-5 py-3 border-b border-stone-100 bg-white shadow-sm">
        <span className="text-2xl font-black tracking-tight text-rose-600">straunt</span>
        <span className="text-xs text-stone-400 font-medium uppercase tracking-widest">LA Restaurant Explorer</span>
      </header>

      {/* Body */}
      <div className="flex flex-1 min-h-0">
        {/* Left: list + detail */}
        <aside className="w-72 shrink-0 flex flex-col border-r border-stone-100 min-h-0">
          <div className="px-4 py-2 border-b border-stone-100 bg-stone-50">
            <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider">
              {restaurants.length} Restaurants
            </p>
          </div>
          <div className="flex-1 min-h-0 overflow-hidden">
            <RestaurantList
              restaurants={restaurants}
              selectedId={selected?.id}
              onSelect={setSelected}
            />
          </div>
          <DetailPanel restaurant={selected} />
        </aside>

        {/* Right: map */}
        <main className="flex-1 min-w-0">
          <Map restaurants={restaurants} selected={selected} />
        </main>
      </div>
    </div>
  )
}

export default App
