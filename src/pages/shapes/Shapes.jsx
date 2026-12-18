import { useState } from 'react'

const shapes = [
  {
    name: 'Circle',
    emoji: '🔵',
    sides: 0,
    color: '#60a5fa',
    fact: 'A circle is round and has no corners!'
  },
  {
    name: 'Square',
    emoji: '🟦',
    sides: 4,
    color: '#a78bfa',
    fact: 'A square has 4 equal sides and 4 corners!'
  },
  {
    name: 'Triangle',
    emoji: '🔺',
    sides: 3,
    color: '#f87171',
    fact: 'A triangle has 3 sides and 3 corners!'
  },
  {
    name: 'Rectangle',
    emoji: '🟧',
    sides: 4,
    color: '#fb923c',
    fact: 'A rectangle has 4 sides and 4 corners!'
  },
  {
    name: 'Star',
    emoji: '⭐',
    sides: 10,
    color: '#facc15',
    fact: 'A star shape has 5 pointy tips!'
  },
  {
    name: 'Heart',
    emoji: '❤️',
    sides: 0,
    color: '#fb7185',
    fact: 'A heart is a lovely shape that represents love!'
  },
  {
    name: 'Oval',
    emoji: '🥚',
    sides: 0,
    color: '#34d399',
    fact: 'An oval looks like a stretched circle!'
  },
  {
    name: 'Diamond',
    emoji: '💎',
    sides: 4,
    color: '#22d3ee',
    fact: 'A diamond shape has 4 sides!'
  },
  {
    name: 'Pentagon',
    emoji: '⬟',
    sides: 5,
    color: '#c084fc',
    fact: 'A pentagon has 5 sides!'
  },
  {
    name: 'Hexagon',
    emoji: '⬡',
    sides: 6,
    color: '#4ade80',
    fact: 'A hexagon has 6 sides!'
  },
  {
    name: 'Crescent',
    emoji: '🌙',
    sides: 0,
    color: '#818cf8',
    fact: 'A crescent looks like a curved moon!'
  },
  {
    name: 'Arrow',
    emoji: '⬆️',
    sides: 0,
    color: '#f472b6',
    fact: 'An arrow points in a direction!'
  }
]

function Shapes() {
  const [selectedShape, setSelectedShape] = useState(null)

  return (
    <div className="min-h-screen px-[5%] py-5 sm:px-[6%] sm:py-[30px] bg-[linear-gradient(180deg,#f5f0ff,#fff9e8)] font-[Arial,sans-serif]">

      {/* Header */}
      <header className="text-center px-[10px] py-[25px] sm:px-5 sm:py-[35px]">
        <div className="text-[60px]">🔷</div>

        <h1 className="text-[30px] sm:text-[36px] lg:text-[42px] font-bold text-[#6c4ab6] my-[15px]">Shape World</h1>

        <p className="text-base sm:text-[18px] text-[#555] max-w-[600px] mx-auto leading-[1.6]">
          Let's discover amazing shapes!
          Click on a shape and learn something new.
        </p>
      </header>

      {/* Shapes Section */}
      <section>

        <div className="text-center my-[30px]">
          <h2 className="text-[30px] font-bold text-[#5b3b91]">Let's Learn Shapes! ✨</h2>
          <p className="text-[#666] text-base">Choose a shape to explore.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-[14px] sm:gap-[22px] max-w-[1200px] mx-auto">
          {shapes.map((shape) => {
            const isSelected = selectedShape?.name === shape.name
            return (
              <button
                className={`border-[3px] rounded-[18px] sm:rounded-[22px] px-[10px] py-5 sm:px-[15px] sm:py-[25px] text-center cursor-pointer shadow-[0_5px_15px_rgba(0,0,0,0.06)] transition-[transform,box-shadow] duration-250 hover:-translate-y-1.5 hover:shadow-[0_10px_22px_rgba(0,0,0,0.12)] ${
                  isSelected
                    ? 'border-[#a78bfa] bg-[#f5f0ff]'
                    : 'border-transparent bg-white'
                }`}
                key={shape.name}
                onClick={() => setSelectedShape(shape)}
              >
                <div
                  className="text-[55px] sm:text-[70px] min-h-[85px] flex justify-center items-center"
                  style={{ color: shape.color }}
                >
                  {shape.emoji}
                </div>

                <h3 className="text-[19px] sm:text-[22px] font-bold text-[#333] my-[10px]">{shape.name}</h3>

                <span className="inline-block bg-[#f0e8ff] text-[#6c4ab6] px-3 py-1.5 rounded-[20px] text-[13px]">
                  Click to Learn
                </span>
              </button>
            )
          })}
        </div>

        {/* Selected Shape Information */}
        {selectedShape && (
          <div className="flex flex-col sm:flex-row text-center sm:text-left items-center justify-center gap-[10px] sm:gap-[30px] max-w-[800px] my-[45px] mx-auto p-[22px] sm:p-[30px] bg-white rounded-[25px] shadow-[0_8px_25px_rgba(0,0,0,0.08)] animate-card-appear">

            <div
              className="text-[75px] sm:text-[100px]"
              style={{ color: selectedShape.color }}
            >
              {selectedShape.emoji}
            </div>

            <div>
              <h2 className="text-[#6c4ab6] mt-0 text-[23px] sm:text-[28px] font-bold">
                This is a {selectedShape.name}! 🎉
              </h2>

              {selectedShape.sides > 0 && (
                <p className="text-[15px] sm:text-[17px] text-[#444] leading-[1.7]">
                  <strong>Number of sides:</strong>{' '}
                  {selectedShape.sides}
                </p>
              )}

              <p className="text-[15px] sm:text-[17px] text-[#444] leading-[1.7]">
                <strong>Fun Fact:</strong>{' '}
                {selectedShape.fact}
              </p>
            </div>

          </div>
        )}

      </section>

      {/* Footer */}
      <footer className="flex justify-center items-center gap-3 text-center mt-10 mb-5 text-[#6c4ab6] text-sm sm:text-[17px]">
        <span className="text-[25px]">🌈</span>
        <p>Shapes are everywhere around us!</p>
        <span className="text-[25px]">⭐</span>
      </footer>

    </div>
  )
}

export default Shapes
