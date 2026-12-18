import { useState } from 'react'

const vegetables = [
  {
    name: 'Carrot',
    emoji: '🥕',
    color: 'Orange',
    fact: 'Carrots are crunchy and help keep our eyes healthy.'
  },
  {
    name: 'Broccoli',
    emoji: '🥦',
    color: 'Green',
    fact: 'Broccoli looks like a tiny green tree.'
  },
  {
    name: 'Tomato',
    emoji: '🍅',
    color: 'Red',
    fact: 'Tomatoes are juicy and are often used in salads.'
  },
  {
    name: 'Potato',
    emoji: '🥔',
    color: 'Brown',
    fact: 'Potatoes grow underground.'
  },
  {
    name: 'Corn',
    emoji: '🌽',
    color: 'Yellow',
    fact: 'Corn has many yellow kernels growing on a cob.'
  },
  {
    name: 'Eggplant',
    emoji: '🍆',
    color: 'Purple',
    fact: 'Eggplants usually have shiny purple skin.'
  },
  {
    name: 'Cucumber',
    emoji: '🥒',
    color: 'Green',
    fact: 'Cucumbers are crunchy and contain lots of water.'
  },
  {
    name: 'Bell Pepper',
    emoji: '🫑',
    color: 'Green',
    fact: 'Bell peppers can be green, red, yellow or orange.'
  },
  {
    name: 'Onion',
    emoji: '🧅',
    color: 'Purple and White',
    fact: 'Onions have many layers.'
  },
  {
    name: 'Garlic',
    emoji: '🧄',
    color: 'White',
    fact: 'Garlic is made up of many small cloves.'
  },
  {
    name: 'Pumpkin',
    emoji: '🎃',
    color: 'Orange',
    fact: 'Pumpkins are large vegetables with thick skin.'
  },
  {
    name: 'Lettuce',
    emoji: '🥬',
    color: 'Green',
    fact: 'Lettuce has soft leaves and is often used in salads.'
  }
]

function Vegetables() {
  const [selectedVegetable, setSelectedVegetable] = useState(null)

  return (
    <div className="min-h-screen px-[5%] py-5 sm:px-[6%] sm:py-[30px] bg-[linear-gradient(180deg,#f0fff4,#fff9e8)] font-[Arial,sans-serif]">

      {/* Header */}
      <header className="text-center px-[10px] py-[25px] sm:px-5 sm:py-[35px]">
        <div className="text-[60px]">🥕</div>

        <h1 className="text-[30px] sm:text-[36px] lg:text-[42px] font-bold text-[#388e3c] my-[15px]">Veggie Garden</h1>

        <p className="text-base sm:text-[18px] text-[#555] max-w-[600px] mx-auto leading-[1.6]">
          Let's discover colourful and healthy vegetables!
          Click on a vegetable to learn something fun.
        </p>
      </header>

      {/* Vegetables Section */}
      <section>

        <div className="text-center my-[30px]">
          <h2 className="text-[30px] font-bold text-[#2e7d32]">Meet Our Vegetables! 🥦</h2>
          <p className="text-[#666] text-base">Choose a vegetable to explore.</p>
        </div>

        {/* Vegetable Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-[14px] sm:gap-[22px] max-w-[1200px] mx-auto">
          {vegetables.map((vegetable) => {
            const isSelected = selectedVegetable?.name === vegetable.name
            return (
              <button
                className={`border-[3px] rounded-[18px] sm:rounded-[22px] px-[10px] py-5 sm:px-[15px] sm:py-[25px] text-center cursor-pointer shadow-[0_5px_15px_rgba(0,0,0,0.06)] transition-[transform,box-shadow] duration-250 hover:-translate-y-1.5 hover:shadow-[0_10px_22px_rgba(0,0,0,0.12)] ${
                  isSelected
                    ? 'border-[#66bb6a] bg-[#f0fff4]'
                    : 'border-transparent bg-white'
                }`}
                key={vegetable.name}
                onClick={() => setSelectedVegetable(vegetable)}
              >
                <div className="text-[50px] sm:text-[65px] mb-3">
                  {vegetable.emoji}
                </div>

                <h3 className="text-[19px] sm:text-[22px] font-bold text-[#333] my-[10px]">{vegetable.name}</h3>

                <span className="inline-block bg-[#e8f5e9] text-[#388e3c] px-3 py-1.5 rounded-[20px] text-[13px]">
                  Click to Learn
                </span>
              </button>
            )
          })}
        </div>

        {/* Selected Vegetable Details */}
        {selectedVegetable && (
          <div className="flex flex-col sm:flex-row text-center sm:text-left items-center justify-center gap-[10px] sm:gap-[30px] max-w-[800px] my-[45px] mx-auto p-[22px] sm:p-[30px] bg-white rounded-[25px] shadow-[0_8px_25px_rgba(0,0,0,0.08)] animate-card-appear">

            <div className="text-[75px] sm:text-[100px]">
              {selectedVegetable.emoji}
            </div>

            <div>
              <h2 className="text-[#388e3c] mt-0 text-[23px] sm:text-[28px] font-bold">
                Hello, {selectedVegetable.name}! 🌱
              </h2>

              <p className="text-[15px] sm:text-[17px] text-[#444] leading-[1.7]">
                <strong>Vegetable Name:</strong>{' '}
                {selectedVegetable.name}
              </p>

              <p className="text-[15px] sm:text-[17px] text-[#444] leading-[1.7]">
                <strong>Colour:</strong>{' '}
                {selectedVegetable.color}
              </p>

              <p className="text-[15px] sm:text-[17px] text-[#444] leading-[1.7]">
                <strong>Fun Fact:</strong>{' '}
                {selectedVegetable.fact}
              </p>
            </div>

          </div>
        )}

      </section>

      {/* Footer */}
      <footer className="flex justify-center items-center gap-3 text-center mt-10 mb-5 text-[#388e3c] text-sm sm:text-[17px]">
        <span className="text-[25px]">🌱</span>
        <p>Eat your vegetables and grow healthy and strong!</p>
        <span className="text-[25px]">🌟</span>
      </footer>

    </div>
  )
}

export default Vegetables
