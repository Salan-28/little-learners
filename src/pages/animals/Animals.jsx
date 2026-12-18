// Animals.jsx

import { useState } from 'react'

const animals = [
  {
    name: 'Lion',
    emoji: '🦁',
    category: 'Wild Animal',
    sound: 'Roar!',
    fact: 'The lion is known as the king of the jungle.'
  },
  {
    name: 'Elephant',
    emoji: '🐘',
    category: 'Wild Animal',
    sound: 'Trumpet!',
    fact: 'Elephants have long trunks and big ears.'
  },
  {
    name: 'Monkey',
    emoji: '🐒',
    category: 'Wild Animal',
    sound: 'Ooh ooh ah ah!',
    fact: 'Monkeys love climbing trees.'
  },
  {
    name: 'Tiger',
    emoji: '🐯',
    category: 'Wild Animal',
    sound: 'Roar!',
    fact: 'Tigers have beautiful orange and black stripes.'
  },
  {
    name: 'Giraffe',
    emoji: '🦒',
    category: 'Wild Animal',
    sound: 'Hum!',
    fact: 'Giraffes have very long necks.'
  },
  {
    name: 'Dog',
    emoji: '🐶',
    category: 'Pet Animal',
    sound: 'Woof woof!',
    fact: 'Dogs are friendly animals and great companions.'
  },
  {
    name: 'Cat',
    emoji: '🐱',
    category: 'Pet Animal',
    sound: 'Meow!',
    fact: 'Cats love sleeping and playing.'
  },
  {
    name: 'Cow',
    emoji: '🐮',
    category: 'Farm Animal',
    sound: 'Moo!',
    fact: 'Cows give us milk.'
  },
  {
    name: 'Sheep',
    emoji: '🐑',
    category: 'Farm Animal',
    sound: 'Baa baa!',
    fact: 'Sheep have soft wool.'
  },
  {
    name: 'Duck',
    emoji: '🦆',
    category: 'Farm Animal',
    sound: 'Quack quack!',
    fact: 'Ducks love swimming in water.'
  },
  {
    name: 'Rabbit',
    emoji: '🐰',
    category: 'Pet Animal',
    sound: 'Sniff sniff!',
    fact: 'Rabbits have long ears and love carrots.'
  },
  {
    name: 'Bear',
    emoji: '🐻',
    category: 'Wild Animal',
    sound: 'Growl!',
    fact: 'Bears are strong animals.'
  }
]

function Animals() {
  const [selectedAnimal, setSelectedAnimal] = useState(null)

  return (
    <div className="min-h-screen px-[5%] py-5 sm:px-[6%] sm:py-[30px] bg-[linear-gradient(180deg,#fff9e8,#f0fff4)] font-[Arial,sans-serif]">

      {/* Header */}
      <header className="text-center px-[10px] py-[25px] sm:px-5 sm:py-[35px]">
        <span className="text-[55px]">🐾</span>

        <h1 className="text-[30px] sm:text-[36px] lg:text-[42px] font-bold text-[#2d6a4f] my-[15px]">Animal Kingdom</h1>

        <p className="text-base sm:text-[18px] text-[#555] max-w-[600px] mx-auto leading-[1.6]">
          Let's meet amazing animals and learn
          about their names and sounds!
        </p>
      </header>

      {/* Animal Cards */}
      <section>

        <div className="text-center my-[30px]">
          <h2 className="text-[30px] font-bold text-[#264653]">Meet Our Animals 🐾</h2>
          <p className="text-[#666] text-base">Click on an animal to learn more!</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-[14px] sm:gap-[22px] max-w-[1200px] mx-auto">
          {animals.map((animal) => {
            const isSelected = selectedAnimal?.name === animal.name
            return (
              <button
                className={`border-[3px] rounded-[18px] sm:rounded-[22px] px-[10px] py-5 sm:px-[15px] sm:py-[25px] text-center cursor-pointer shadow-[0_5px_15px_rgba(0,0,0,0.06)] transition-[transform,box-shadow] duration-250 hover:-translate-y-1.5 hover:shadow-[0_10px_22px_rgba(0,0,0,0.12)] ${
                  isSelected
                    ? 'border-[#52b788] bg-[#eafff2]'
                    : 'border-transparent bg-white'
                }`}
                key={animal.name}
                onClick={() => setSelectedAnimal(animal)}
              >
                <div className="text-[50px] sm:text-[65px] mb-3">
                  {animal.emoji}
                </div>

                <h3 className="text-[19px] sm:text-[22px] font-bold text-[#333] my-[10px]">{animal.name}</h3>

                <span className="inline-block bg-[#e9f5ec] text-[#2d6a4f] px-3 py-1.5 rounded-[20px] text-[13px]">
                  {animal.category}
                </span>
              </button>
            )
          })}
        </div>

        {/* Selected Animal */}
        {selectedAnimal && (
          <div className="flex flex-col sm:flex-row text-center sm:text-left items-center justify-center gap-[10px] sm:gap-[30px] max-w-[800px] my-[45px] mx-auto p-[22px] sm:p-[30px] bg-white rounded-[25px] shadow-[0_8px_25px_rgba(0,0,0,0.08)] animate-card-appear">
            <div className="text-[75px] sm:text-[100px]">
              {selectedAnimal.emoji}
            </div>

            <div>
              <h2 className="text-[#2d6a4f] mt-0 text-[23px] sm:text-[28px] font-bold">
                Hello, {selectedAnimal.name}! 👋
              </h2>

              <p className="text-[15px] sm:text-[17px] text-[#444] leading-[1.7]">
                <strong>Animal:</strong>{' '}
                {selectedAnimal.name}
              </p>

              <p className="text-[15px] sm:text-[17px] text-[#444] leading-[1.7]">
                <strong>Sound:</strong>{' '}
                {selectedAnimal.sound}
              </p>

              <p className="text-[15px] sm:text-[17px] text-[#444] leading-[1.7]">
                <strong>Fun Fact:</strong>{' '}
                {selectedAnimal.fact}
              </p>
            </div>
          </div>
        )}

      </section>

      {/* Footer Message */}
      <div className="flex justify-center items-center gap-3 text-center mt-10 mb-5 text-[#2d6a4f] text-sm sm:text-[17px]">
        <span className="text-[25px]">🌟</span>
        <p>
          Keep exploring and discover more amazing animals!
        </p>
        <span className="text-[25px]">🌟</span>
      </div>

    </div>
  )
}

export default Animals
