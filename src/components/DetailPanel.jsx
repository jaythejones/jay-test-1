export default function DetailPanel({ restaurant }) {
  if (!restaurant) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-stone-300 gap-2 p-8 text-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <p className="text-sm">Select a restaurant to see details</p>
      </div>
    )
  }

  return (
    <div className="p-5 border-t border-stone-100">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <h2 className="text-base font-bold text-stone-800">{restaurant.name}</h2>
          <p className="text-sm text-stone-400">{restaurant.cuisine}</p>
        </div>
        <div className="text-right shrink-0">
          <p className="text-sm font-medium text-stone-600">{restaurant.price}</p>
          <p className="text-xs text-yellow-500">★ {restaurant.rating}</p>
        </div>
      </div>
      <p className="text-sm text-stone-600 mb-3">{restaurant.description}</p>
      <div className="flex items-center gap-1.5 text-xs text-stone-400">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        </svg>
        {restaurant.address}
      </div>
      <div className="flex items-center gap-1.5 text-xs text-stone-400 mt-1">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
        {restaurant.lat.toFixed(4)}, {restaurant.lng.toFixed(4)}
      </div>
    </div>
  )
}
