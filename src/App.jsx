import React from 'react'
import Card from './Card'

const App = () => {
  const animalNames = ['lion', 'leopard', 'cat', 'elephant', 'ant']

  return (
    <div className="min-h-screen w-full bg-[#eee] flex items-center justify-center p-6">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {animalNames.map((item, i) => (
          <Card 
            key={i} 
            heading={item} 
            page={`/${item}`} 
            para="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, natus! Click to see more"
          />
        ))}
      </div>
    </div>
  )
}

export default App
