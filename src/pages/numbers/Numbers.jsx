function Numbers() {
  const numbers = [
    1, 2, 3, 4, 5,
    6, 7, 8, 9, 10
  ]

  return (
    <div className="min-h-screen px-[6%] py-10 bg-[#f0f7ff]">

      {/* Header */}
      <header className="text-center px-5 py-[45px] bg-[#dcecff] rounded-[25px] mb-[45px]">
        <h1 className="text-[27px] sm:text-[36px] font-bold text-[#2463a6] mb-[15px]">🔢 Welcome to Number World!</h1>
        <p className="text-[17px] text-[#555]">Let's have fun learning numbers together!</p>
      </header>

      {/* Main Content */}
      <main className="max-w-[1000px] mx-auto">

        <h2 className="text-center text-[24px] sm:text-[30px] font-bold text-[#24476d] mb-3">Let's Learn Numbers!</h2>

        <p className="text-center text-[#666] mb-[35px]">
          Explore numbers and discover the joy of counting!
        </p>

        {/* Number Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-[14px] sm:gap-[22px]">

          {numbers.map((number) => (
            <div
              className="min-h-[95px] sm:min-h-[120px] bg-white rounded-[22px] flex justify-center items-center text-[35px] sm:text-[45px] font-bold text-[#2876c5] shadow-[0_5px_15px_rgba(0,0,0,0.06)] cursor-pointer transition duration-300 hover:bg-[#3988d9] hover:text-white hover:-translate-y-1.5"
              key={number}
            >
              <span>{number}</span>
            </div>
          ))}

        </div>

        <p className="text-center mt-10 text-[17px] text-[#555]">
          🌟 Great job! Let's count together!
        </p>

      </main>

    </div>
  )
}

export default Numbers
