import { useState } from 'react'

const fruits = [
  {
    name: 'Apple',
    emoji: '🍎',
    color: 'Red',
    fact: 'Apples are crunchy and grow on trees.'
  },
  {
    name: 'Banana',
    emoji: '🍌',
    color: 'Yellow',
    fact: 'Bananas are soft, sweet and easy to peel.'
  },
  {
    name: 'Orange',
    emoji: '🍊',
    color: 'Orange',
    fact: 'Oranges are juicy fruits rich in vitamin C.'
  },
  {
    name: 'Grapes',
    emoji: '🍇',
    color: 'Purple',
    fact: 'Grapes grow together in bunches.'
  },
  {
    name: 'Strawberry',
    emoji: '🍓',
    color: 'Red',
    fact: 'Strawberries have tiny seeds on their outside.'
  },
  {
    name: 'Watermelon',
    emoji: '🍉',
    color: 'Green and Red',
    fact: 'Watermelons are full of water and are very refreshing.'
  },
  {
    name: 'Pineapple',
    emoji: '🍍',
    color: 'Yellow',
    fact: 'Pineapples have a spiky crown on top.'
  },
  {
    name: 'Mango',
    emoji: '🥭',
    color: 'Yellow and Orange',
    fact: 'Mangoes are sweet tropical fruits.'
  },
  {
    name: 'Cherry',
    emoji: '🍒',
    color: 'Red',
    fact: 'Cherries are small fruits that grow in pairs.'
  },
  {
    name: 'Pear',
    emoji: '🍐',
    color: 'Green',
    fact: 'Pears are juicy and have a round bottom.'
  },
  {
    name: 'Peach',
    emoji: '🍑',
    color: 'Pink and Orange',
    fact: 'Peaches have soft, fuzzy skin.'
  },
  {
    name: 'Lemon',
    emoji: '🍋',
    color: 'Yellow',
    fact: 'Lemons have a sour taste.'
  }
]

function Fruits() {
  const [selectedFruit, setSelectedFruit] = useState(null)

  return (
    <div className="min-h-screen px-[5%] py-5 sm:px-[6%] sm:py-[30px] bg-[linear-gradient(180deg,#fff1f2,#fff9e8)] font-[Arial,sans-serif]">

      {/* Header */}
      <header className="text-center px-[10px] py-[25px] sm:px-5 sm:py-[35px]">
        <div className="text-[60px]">🍓</div>

        <h1 className="text-[30px] sm:text-[36px] lg:text-[42px] font-bold text-[#e85d75] my-[15px]">Fruit Garden</h1>

        <p className="text-base sm:text-[18px] text-[#555] max-w-[600px] mx-auto leading-[1.6]">
          Let's explore delicious fruits!
          Click on a fruit to discover something fun.
        </p>
      </header>

      {/* Fruits Section */}
      <section>

        <div className="text-center my-[30px]">
          <h2 className="text-[30px] font-bold text-[#d94862]">Meet Our Fruits! 🍉</h2>
          <p className="text-[#666] text-base">Choose your favourite fruit to learn about it.</p>
        </div>

        {/* Fruit Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-[14px] sm:gap-[22px] max-w-[1200px] mx-auto">
          {fruits.map((fruit) => {
            const isSelected = selectedFruit?.name === fruit.name
            return (
              <button
                className={`border-[3px] rounded-[18px] sm:rounded-[22px] px-[10px] py-5 sm:px-[15px] sm:py-[25px] text-center cursor-pointer shadow-[0_5px_15px_rgba(0,0,0,0.06)] transition-[transform,box-shadow] duration-250 hover:-translate-y-1.5 hover:shadow-[0_10px_22px_rgba(0,0,0,0.12)] ${
                  isSelected
                    ? 'border-[#fb7185] bg-[#fff1f2]'
                    : 'border-transparent bg-white'
                }`}
                key={fruit.name}
                onClick={() => setSelectedFruit(fruit)}
              >
                <div className="text-[50px] sm:text-[65px] mb-3">
                  {fruit.emoji}
                </div>

                <h3 className="text-[19px] sm:text-[22px] font-bold text-[#333] my-[10px]">{fruit.name}</h3>

                <span className="inline-block bg-[#ffe4e8] text-[#d94862] px-3 py-1.5 rounded-[20px] text-[13px]">
                  Click to Learn
                </span>
              </button>
            )
          })}
        </div>

        {/* Selected Fruit Details */}
        {selectedFruit && (
          <div className="flex flex-col sm:flex-row text-center sm:text-left items-center justify-center gap-[10px] sm:gap-[30px] max-w-[800px] my-[45px] mx-auto p-[22px] sm:p-[30px] bg-white rounded-[25px] shadow-[0_8px_25px_rgba(0,0,0,0.08)] animate-card-appear">

            <div className="text-[75px] sm:text-[100px]">
              {selectedFruit.emoji}
            </div>

            <div>
              <h2 className="text-[#e85d75] mt-0 text-[23px] sm:text-[28px] font-bold">
                Yummy {selectedFruit.name}! 😋
              </h2>

              <p className="text-[15px] sm:text-[17px] text-[#444] leading-[1.7]">
                <strong>Fruit Name:</strong>{' '}
                {selectedFruit.name}
              </p>

              <p className="text-[15px] sm:text-[17px] text-[#444] leading-[1.7]">
                <strong>Colour:</strong>{' '}
                {selectedFruit.color}
              </p>

              <p className="text-[15px] sm:text-[17px] text-[#444] leading-[1.7]">
                <strong>Fun Fact:</strong>{' '}
                {selectedFruit.fact}
              </p>
            </div>

          </div>
        )}

      </section>

      {/* Footer */}
      <footer className="flex justify-center items-center gap-3 text-center mt-10 mb-5 text-[#e85d75] text-sm sm:text-[17px]">
        <span className="text-[25px]">🌈</span>
        <p>Eat healthy fruits and grow strong!</p>
        <span className="text-[25px]">🍎</span>
      </footer>

    </div>
  )
}

export default Fruits
