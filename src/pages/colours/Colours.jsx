import { useState } from 'react'

const colours = [
  { name: 'Red', hex: '#FF5252', emoji: '🍎' },
  { name: 'Blue', hex: '#4285F4', emoji: '🐳' },
  { name: 'Yellow', hex: '#FFD740', emoji: '🌞' },
  { name: 'Green', hex: '#4CAF50', emoji: '🍀' },
  { name: 'Orange', hex: '#FF9800', emoji: '🍊' },
  { name: 'Purple', hex: '#9C27B0', emoji: '🍇' },
  { name: 'Pink', hex: '#F48FB1', emoji: '🌸' },
  { name: 'Brown', hex: '#795548', emoji: '🐻' },
  { name: 'Black', hex: '#333333', emoji: '🐈‍⬛' },
  { name: 'White', hex: '#FFFFFF', emoji: '☁️' }
]

function Colours() {
  const [selectedColour, setSelectedColour] = useState(null)

  return (
    <div className="min-h-screen px-[5%] py-[25px] sm:px-[6%] sm:py-10 bg-[#fffaf5]">

      {/* Welcome Header */}
      <header className="text-center px-5 py-[45px] bg-[#fff0f5] rounded-[25px] mb-[45px]">
        <h1 className="text-[27px] sm:text-[36px] font-bold text-[#d94d91] mb-[15px]">🎨 Welcome to Colour World!</h1>
        <p className="text-[17px] text-[#555]">Let's discover beautiful colours together!</p>
      </header>

      {/* Main Content */}
      <main className="max-w-[1000px] mx-auto">

        <h2 className="text-center text-[24px] sm:text-[30px] font-bold text-[#373052] mb-3">Explore the Colours!</h2>

        <p className="text-center text-[#666] mb-[35px]">
          Click on a colour to discover its name!
        </p>

        {/* Colour Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-[14px] sm:gap-5">

          {colours.map((colour) => (
            <button
              className="border-2 border-[#f0eaf5] bg-white rounded-[20px] px-[10px] py-[25px] cursor-pointer transition duration-300 font-inherit hover:-translate-y-[5px] hover:border-[#d9c8f5] hover:shadow-[0_8px_18px_rgba(0,0,0,0.08)]"
              key={colour.name}
              onClick={() => setSelectedColour(colour)}
            >
              <div
                className="w-[65px] h-[65px] sm:w-[75px] sm:h-[75px] rounded-full mx-auto mb-[15px] border-[3px] border-[#eee]"
                style={{ backgroundColor: colour.hex }}
              />

              <h3 className="text-[#373052] mb-2 text-[18px] font-bold">{colour.name}</h3>

              <span className="text-[25px]">
                {colour.emoji}
              </span>
            </button>
          ))}

        </div>

        {/* Selected Colour */}
        {selectedColour && (
          <section className="text-center bg-white rounded-[20px] p-[30px] mt-[35px] shadow-[0_5px_20px_rgba(0,0,0,0.05)]">

            <div
              className="w-[100px] h-[100px] rounded-full mx-auto mb-[15px] border-[3px] border-[#eee]"
              style={{
                backgroundColor: selectedColour.hex
              }}
            />

            <h2 className="text-[#6845c5] text-[30px] font-bold">{selectedColour.name}!</h2>

            <p className="text-[#666] mt-[10px] text-[17px]">
              You selected {selectedColour.name}!
              {' '}{selectedColour.emoji}
            </p>

          </section>
        )}

      </main>

    </div>
  )
}

export default Colours
