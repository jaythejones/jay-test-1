export default function RestaurantList({ restaurants, selectedId, onSelect }) {
  return (
    <div className="h-full overflow-y-auto divide-y divide-stone-100">
      {restaurants.map((r) => (
        <button
          key={r.id}
          onClick={() => onSelect(r)}
          className={`w-full text-left px-4 py-3 transition-colors ${
            selectedId === r.id
              ? "bg-rose-50 border-l-4 border-rose-500"
              : "hover:bg-stone-50 border-l-4 border-transparent"
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className={`font-semibold text-sm truncate ${selectedId === r.id ? "text-rose-700" : "text-stone-800"}`}>
                {r.name}
              </p>
              <p className="text-xs text-stone-400 truncate">{r.cuisine}</p>
            </div>
            <span className="text-xs text-stone-400 shrink-0">{r.price}</span>
          </div>
          <div className="flex items-center gap-1 mt-1">
            <span className="text-yellow-400 text-xs">★</span>
            <span className="text-xs text-stone-500">{r.rating}</span>
          </div>
        </button>
      ))}
    </div>
  )
}
