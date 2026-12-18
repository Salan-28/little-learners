import { useState, useRef, useEffect } from 'react'

const alphabetData = [
  { letter: 'A', word: 'Apple', emoji: '🍎' },
  { letter: 'B', word: 'Ball', emoji: '⚽' },
  { letter: 'C', word: 'Cat', emoji: '🐱' },
  { letter: 'D', word: 'Dog', emoji: '🐶' },
  { letter: 'E', word: 'Elephant', emoji: '🐘' },
  { letter: 'F', word: 'Fish', emoji: '🐟' },
  { letter: 'G', word: 'Grapes', emoji: '🍇' },
  { letter: 'H', word: 'Hat', emoji: '🎩' },
  { letter: 'I', word: 'Ice Cream', emoji: '🍦' },
  { letter: 'J', word: 'Juice', emoji: '🧃' },
  { letter: 'K', word: 'Kite', emoji: '🪁' },
  { letter: 'L', word: 'Lion', emoji: '🦁' },
  { letter: 'M', word: 'Monkey', emoji: '🐵' },
  { letter: 'N', word: 'Nest', emoji: '🪺' },
  { letter: 'O', word: 'Orange', emoji: '🍊' },
  { letter: 'P', word: 'Penguin', emoji: '🐧' },
  { letter: 'Q', word: 'Queen', emoji: '👑' },
  { letter: 'R', word: 'Rabbit', emoji: '🐰' },
  { letter: 'S', word: 'Sun', emoji: '☀️' },
  { letter: 'T', word: 'Tiger', emoji: '🐯' },
  { letter: 'U', word: 'Umbrella', emoji: '☂️' },
  { letter: 'V', word: 'Van', emoji: '🚐' },
  { letter: 'W', word: 'Whale', emoji: '🐳' },
  { letter: 'X', word: 'Xylophone', emoji: '🎼' },
  { letter: 'Y', word: 'Yo-yo', emoji: '🪀' },
  { letter: 'Z', word: 'Zebra', emoji: '🦓' },
]

const cardPalette = [
  'bg-[#eee7ff] text-[#7653d6] shadow-[0_5px_0_#d8caf8]',
  'bg-[#ffe8ef] text-[#e65b8c] shadow-[0_5px_0_#ffcbd9]',
  'bg-[#e4f6ff] text-[#389acb] shadow-[0_5px_0_#c1e8fa]',
  'bg-[#e6f8e9] text-[#48a96a] shadow-[0_5px_0_#c6ebce]',
]

const quizOptionPalette = [
  'bg-[#f4efff] text-[#7956df] border-[#e7dcff] shadow-[0_5px_0_#dfd1fa]',
  'bg-[#fff0f5] text-[#e65b8c] border-[#ffd8e5] shadow-[0_5px_0_#ffcbd9]',
  'bg-[#eaf8ff] text-[#389acb] border-[#d0efff] shadow-[0_5px_0_#c1e8fa]',
  'bg-[#edfaef] text-[#48a96a] border-[#d4f1d9] shadow-[0_5px_0_#c6ebce]',
]

function Alphabet() {
  const [selectedLetter, setSelectedLetter] = useState(null)

  // Quiz states
  const [quizQuestions, setQuizQuestions] = useState([])
  const [quizIndex, setQuizIndex] = useState(0)
  const [quizScore, setQuizScore] = useState(0)
  const [quizAnswer, setQuizAnswer] = useState(null)
  const [quizStarted, setQuizStarted] = useState(false)
  const [quizFinished, setQuizFinished] = useState(false)

  const canvasRef = useRef(null)
  const drawingRef = useRef(false)

  // Draw the faint letter guide on the tracing canvas
  useEffect(() => {
    const canvas = canvasRef.current

    if (!canvas || !selectedLetter) return

    const ctx = canvas.getContext('2d')

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    ctx.font = 'bold 220px Arial'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#e8e8e8'

    ctx.fillText(
      selectedLetter.letter,
      canvas.width / 2,
      canvas.height / 2
    )
  }, [selectedLetter])

  // Speak letters and words
  const speak = (text) => {
    if (!('speechSynthesis' in window)) {
      alert('Sorry, speech is not supported in this browser.')
      return
    }

    window.speechSynthesis.cancel()

    const speech = new SpeechSynthesisUtterance(text)
    speech.rate = 0.85
    speech.pitch = 1.1

    window.speechSynthesis.speak(speech)
  }

  // Get mouse or touch position on canvas
  const getCanvasPosition = (event) => {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()

    return {
      x: (event.clientX - rect.left) * (canvas.width / rect.width),
      y: (event.clientY - rect.top) * (canvas.height / rect.height),
    }
  }

  // Start tracing
  const startDrawing = (event) => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    drawingRef.current = true
    canvas.setPointerCapture(event.pointerId)

    const position = getCanvasPosition(event)

    ctx.beginPath()
    ctx.moveTo(position.x, position.y)
  }

  // Draw on canvas
  const draw = (event) => {
    if (!drawingRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const position = getCanvasPosition(event)

    ctx.lineWidth = 12
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.strokeStyle = '#7454d4'

    ctx.lineTo(position.x, position.y)
    ctx.stroke()
  }

  // Stop tracing
  const stopDrawing = () => {
    drawingRef.current = false
  }

  // Clear tracing
  const clearTracing = () => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    ctx.font = 'bold 220px Arial'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#e8e8e8'

    ctx.fillText(
      selectedLetter.letter,
      canvas.width / 2,
      canvas.height / 2
    )
  }

  // Shuffle array
  const shuffleArray = (array) => {
    const shuffled = [...array]

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }

    return shuffled
  }

  // Start quiz
  const startQuiz = () => {
    const shuffledLetters = shuffleArray(alphabetData)

    const questions = shuffledLetters.slice(0, 5).map((item) => {
      const wrongAnswers = shuffleArray(
        alphabetData.filter(
          (letter) => letter.letter !== item.letter
        )
      ).slice(0, 3)

      const choices = shuffleArray([...wrongAnswers, item])

      return {
        question: item,
        choices,
      }
    })

    setQuizQuestions(questions)
    setQuizIndex(0)
    setQuizScore(0)
    setQuizAnswer(null)
    setQuizStarted(true)
    setQuizFinished(false)
  }

  // Check answer
  const checkAnswer = (answer) => {
    if (quizAnswer !== null) return

    setQuizAnswer(answer)

    if (
      answer.letter ===
      quizQuestions[quizIndex].question.letter
    ) {
      setQuizScore((score) => score + 1)
    }
  }

  // Next question
  const nextQuestion = () => {
    if (quizIndex === quizQuestions.length - 1) {
      setQuizFinished(true)
    } else {
      setQuizIndex((index) => index + 1)
      setQuizAnswer(null)
    }
  }

  return (
    <div className="min-h-screen px-[10px] pt-[15px] pb-[35px] sm:px-5 sm:pt-[30px] sm:pb-[60px] bg-[linear-gradient(135deg,#f5f0ff,#fff5fa,#eef8ff)] font-['Nunito','Arial',sans-serif] text-[#42365f] [&_button:focus-visible]:outline-[3px] [&_button:focus-visible]:outline-[#ffab46] [&_button:focus-visible]:outline-offset-4">

      <header className="max-w-[1100px] mx-auto mb-5 sm:mb-[35px] px-[15px] py-7 sm:px-5 sm:py-8 lg:px-[25px] lg:py-[38px] text-center bg-[linear-gradient(135deg,#7956df,#a47cf0)] rounded-[20px] sm:rounded-[28px] text-white shadow-[0_10px_25px_rgba(111,75,190,0.2)]">
        <h1 className="m-0 mb-3 text-[1.55rem] min-[361px]:text-[1.8rem] sm:text-[clamp(2rem,5vw,3rem)] font-black tracking-[-1px]">🔤 Alphabet Learning</h1>
        <p className="m-0 text-[clamp(1rem,2vw,1.2rem)] text-[#f4edff]">Let's explore the wonderful world of letters!</p>
      </header>

      <section className="w-full max-w-[1100px] mx-auto px-3 py-[18px] sm:p-[25px] lg:p-[30px] rounded-[20px] sm:rounded-[28px] bg-white/92 shadow-[0_10px_35px_rgba(83,65,125,0.08)]">

        <h2 className="m-0 mb-[10px] text-[#7653d6] text-center text-[clamp(1.6rem,4vw,2.2rem)] font-black">Learn Your ABCs! 🌈</h2>

        <p className="m-0 mb-7 text-center text-[#89819e] text-base">
          Click on any letter to learn a new word!
        </p>

        {/* Alphabet Cards */}
        <div className="grid grid-cols-3 min-[361px]:grid-cols-4 sm:grid-cols-6 lg:grid-cols-7 gap-[10px] sm:gap-3 lg:gap-[14px] mt-5 mb-[25px] sm:mt-[25px] sm:mb-[35px]">
          {alphabetData.map((item, index) => {
            const isSelected = selectedLetter?.letter === item.letter
            return (
              <button
                className={`min-w-0 aspect-square border-2 rounded-[14px] sm:rounded-[18px] text-[1.7rem] sm:text-[clamp(1.5rem,3vw,2rem)] font-black cursor-pointer transition duration-200 ease-in-out motion-reduce:transition-none hover:-translate-y-[5px] hover:brightness-[1.03] active:translate-y-[2px] active:shadow-none ${
                  isSelected
                    ? 'bg-[linear-gradient(135deg,#7956df,#a47cf0)] text-white border-[#6743c5] shadow-[0_5px_0_#6241bd,0_8px_18px_rgba(100,65,189,0.2)] -translate-y-[3px]'
                    : `border-transparent ${cardPalette[index % 4]}`
                }`}
                key={item.letter}
                onClick={() => setSelectedLetter(item)}
              >
                {item.letter}
              </button>
            )
          })}
        </div>

        {/* Selected Letter Learning Card */}
        {selectedLetter ? (
          <>
            <div className="relative overflow-hidden my-[35px] mx-auto px-[15px] py-[30px] sm:px-[25px] sm:py-[35px] border-2 border-[#eee4ff] rounded-[20px] sm:rounded-[28px] bg-[linear-gradient(145deg,#faf7ff,#fff1f7)] text-center shadow-[0_8px_25px_rgba(100,75,150,0.08)] before:content-['✨'] before:absolute before:top-[15px] before:left-5 before:text-[1.4rem] sm:before:text-[2rem] after:content-['🌈'] after:absolute after:right-5 after:bottom-[15px] after:text-[1.4rem] sm:after:text-[2rem]">

              <div className="flex justify-center items-center gap-3 sm:gap-[18px] text-[#7956df] text-[clamp(5rem,12vw,8rem)] font-black leading-[1.1]">
                {selectedLetter.letter}
                <span className="text-[#e77ba7] text-[clamp(4rem,10vw,6.5rem)]">
                  {selectedLetter.letter.toLowerCase()}
                </span>
              </div>

              <div className="my-[15px] text-[clamp(4rem,9vw,6rem)] animate-alphabet-bounce motion-reduce:animate-none">
                {selectedLetter.emoji}
              </div>

              <h2 className="my-3 text-[#7653d6] text-[clamp(1.5rem,4vw,2rem)] font-black">
                {selectedLetter.letter} for {selectedLetter.word}!
              </h2>

              <p className="mt-[10px] mb-5 text-[#89819e] text-[1.1rem]">
                {selectedLetter.letter} is for {selectedLetter.word}
              </p>

              <button
                className="inline-flex items-center justify-center gap-[10px] w-full max-w-[250px] sm:w-auto sm:min-w-[180px] px-[30px] py-[15px] border-none rounded-2xl bg-[linear-gradient(135deg,#7956df,#a47cf0)] text-white text-[1.1rem] font-black cursor-pointer shadow-[0_6px_0_#6241bd] transition duration-200 ease-in-out motion-reduce:transition-none hover:-translate-y-[3px] hover:shadow-[0_9px_0_#6241bd] active:translate-y-[3px] active:shadow-[0_2px_0_#6241bd]"
                onClick={() =>
                  speak(
                    `${selectedLetter.letter}. ${selectedLetter.word}. ${selectedLetter.letter} for ${selectedLetter.word}.`
                  )
                }
              >
                🔊 Listen
              </button>

            </div>

            {/* Letter Tracing */}
            <div className="max-w-[780px] my-[25px] sm:my-10 mx-auto px-3 py-[22px] sm:p-[30px] border-2 border-[#e9ddff] rounded-[20px] sm:rounded-[28px] bg-[linear-gradient(145deg,#ffffff,#f8f3ff)] text-center shadow-[0_10px_30px_rgba(100,75,150,0.09)]">

              <h2 className="m-0 mb-3 text-[#7653d6] text-[clamp(1.5rem,4vw,2rem)] font-black">
                ✏️ Let's Trace {selectedLetter.letter}!
              </h2>

              <p className="mt-[10px] mb-5 text-[#89819e] text-base leading-[1.6]">
                Follow the faint letter with your finger or mouse.
              </p>

              <canvas
                ref={canvasRef}
                className="block w-full max-w-[600px] h-auto aspect-[2/1] my-5 mx-auto border-2 sm:border-[3px] border-dashed border-[#c7b3f3] rounded-[15px] sm:rounded-[22px] bg-white bg-[radial-gradient(#e9e1fb_1px,transparent_1px)] bg-[length:18px_18px] shadow-[inset_0_3px_12px_rgba(100,70,160,0.05)] cursor-crosshair touch-none"
                width={600}
                height={300}
                onPointerDown={startDrawing}
                onPointerMove={draw}
                onPointerUp={stopDrawing}
                onPointerCancel={stopDrawing}
                onPointerLeave={stopDrawing}
              />

              <button
                className="inline-flex items-center justify-center gap-[9px] w-full max-w-[250px] sm:w-auto sm:min-w-[190px] px-[25px] py-[13px] my-[10px] mx-auto border-2 border-[#ffb4c5] rounded-[15px] bg-[#fff0f4] text-[#d84d76] text-base font-black cursor-pointer transition duration-200 ease-in-out motion-reduce:transition-none hover:bg-[#ffe0e9] hover:-translate-y-[3px] hover:shadow-[0_5px_12px_rgba(216,77,118,0.12)]"
                onClick={clearTracing}
              >
                🔄 Clear and Try Again
              </button>

            </div>
          </>
        ) : (
          <p className="my-[30px] mx-auto p-[25px] border-2 border-dashed border-[#d8c7fa] rounded-[20px] bg-[#faf7ff] text-[#7956df] text-center text-[1.1rem] font-extrabold">
            Choose a letter to start learning! 🌟
          </p>
        )}

        {/* Alphabet Quiz */}
        <div className="mt-[30px] sm:mt-[45px] mb-[10px] mx-auto px-3 py-[25px] sm:px-[25px] sm:py-[35px] border-2 border-[#e9ddff] rounded-[20px] sm:rounded-[28px] bg-[linear-gradient(145deg,#f8f4ff,#fff3f8)] text-center">

          <h2 className="m-0 mb-[10px] text-[#7653d6] text-[clamp(1.6rem,4vw,2.2rem)] font-black">🎮 Alphabet Challenge</h2>

          <p className="mt-[10px] mb-[25px] text-[#89819e] text-base">
            Let's see how many letters you know!
          </p>

          {/* Start Screen */}
          {!quizStarted && !quizFinished && (
            <button
              className="px-[35px] py-[15px] border-none rounded-2xl bg-[linear-gradient(135deg,#ff9c55,#ffbf67)] text-white text-[1.1rem] font-black cursor-pointer shadow-[0_6px_0_#df813c] transition duration-200 ease-in-out motion-reduce:transition-none hover:-translate-y-[3px] hover:shadow-[0_9px_0_#df813c] active:translate-y-[3px] active:shadow-[0_2px_0_#df813c]"
              onClick={startQuiz}
            >
              🚀 Start Quiz
            </button>
          )}

          {/* Quiz Questions */}
          {quizStarted &&
            !quizFinished &&
            quizQuestions.length > 0 && (
              <div className="max-w-[650px] mt-[25px] mx-auto px-3 py-[22px] sm:p-[30px] rounded-[24px] bg-white shadow-[0_8px_25px_rgba(100,75,150,0.08)]">

                <p className="inline-block px-5 py-[9px] rounded-[30px] bg-[#eee7ff] text-[#7956df] text-[0.95rem] font-black">
                  Question {quizIndex + 1} of {quizQuestions.length}
                </p>

                <div className="my-[15px] text-[clamp(4rem,9vw,5.5rem)]">
                  {quizQuestions[quizIndex].question.emoji}
                </div>

                <h3 className="mt-[15px] mb-[25px] text-[#51436f] text-[clamp(1.2rem,3vw,1.6rem)] font-black leading-[1.5]">
                  Which letter does{' '}
                  {quizQuestions[quizIndex].question.word}{' '}
                  start with?
                </h3>

                <div className="grid grid-cols-4 gap-2 min-[361px]:gap-[10px] sm:gap-[15px] max-w-[450px] mx-auto">
                  {quizQuestions[quizIndex].choices.map(
                    (choice, index) => {
                      const isChosen = quizAnswer?.letter === choice.letter
                      const isCorrect =
                        choice.letter === quizQuestions[quizIndex].question.letter

                      const stateClasses = isChosen
                        ? isCorrect
                          ? 'bg-[#d9f9df] border-[3px] border-[#45b96b] text-[#238443] shadow-[0_5px_0_#a4e4b3] opacity-100'
                          : 'bg-[#ffe0e5] border-[3px] border-[#ed7185] text-[#cf405b] shadow-[0_5px_0_#f6b6c1] opacity-100'
                        : `${quizOptionPalette[index % 4]} disabled:opacity-80`

                      return (
                        <button
                          key={choice.letter}
                          className={`aspect-square border-2 rounded-[13px] sm:rounded-[18px] text-[1.4rem] min-[361px]:text-[1.6rem] sm:text-[2rem] font-black cursor-pointer transition duration-200 ease-in-out motion-reduce:transition-none enabled:hover:-translate-y-1 disabled:cursor-default ${stateClasses}`}
                          onClick={() => checkAnswer(choice)}
                          disabled={quizAnswer !== null}
                        >
                          {choice.letter}
                        </button>
                      )
                    }
                  )}
                </div>

                {/* Answer Feedback */}
                {quizAnswer !== null && (
                  <div className="mt-[25px] p-5 rounded-[18px] bg-[#faf7ff]">

                    {quizAnswer.letter ===
                    quizQuestions[quizIndex].question.letter ? (
                      <p className="text-[#249b54] text-[1.2rem] font-black">
                        🎉 Correct! Great job!
                      </p>
                    ) : (
                      <p className="text-[#d75b75] text-[1.1rem] font-extrabold">
                        😊 Good try! The correct answer is{' '}
                        {quizQuestions[quizIndex].question.letter}.
                      </p>
                    )}

                    <button
                      className="px-[25px] py-[13px] mt-[10px] border-none rounded-[14px] bg-[#7956df] text-white text-base font-black cursor-pointer shadow-[0_5px_0_#6241bd] transition duration-200 ease-in-out motion-reduce:transition-none hover:-translate-y-[3px]"
                      onClick={nextQuestion}
                    >
                      {quizIndex === quizQuestions.length - 1
                        ? 'See Results 🏆'
                        : 'Next Question ➡️'}
                    </button>

                  </div>
                )}

              </div>
            )}

          {/* Quiz Results */}
          {quizFinished && (
            <div className="max-w-[600px] mt-[25px] mx-auto px-[15px] py-[25px] sm:px-[25px] sm:py-[35px] border-2 border-[#f4dfaa] rounded-[25px] bg-[linear-gradient(145deg,#fffdf1,#fff4f8)] shadow-[0_10px_25px_rgba(160,125,50,0.08)]">

              <div className="mb-[15px] text-[5rem] animate-alphabet-bounce motion-reduce:animate-none">
                {quizScore === 5
                  ? '🏆'
                  : quizScore >= 3
                  ? '🌟'
                  : '💪'}
              </div>

              <h2 className="my-[10px] text-[#7653d6] text-[1.6rem] sm:text-[2rem] font-black">Quiz Completed!</h2>

              <p className="my-[15px] text-[#e58b42] text-[1.6rem] font-black">
                You scored {quizScore} out of 5!
              </p>

              <div className="my-[15px] text-[2rem] tracking-[5px]">
                {'⭐'.repeat(quizScore)}
              </div>

              <p className="mt-[15px] mb-[25px] text-[#82758f] text-[1.05rem] leading-[1.6]">
                {quizScore === 5
                  ? 'Amazing! You are an alphabet superstar! 🎉'
                  : quizScore >= 3
                  ? 'Well done! Keep practicing! 😊'
                  : 'Great effort! Try again and learn more! 💪'}
              </p>

              <button
                className="px-[35px] py-[15px] border-none rounded-2xl bg-[linear-gradient(135deg,#ff9c55,#ffbf67)] text-white text-[1.1rem] font-black cursor-pointer shadow-[0_6px_0_#df813c] transition duration-200 ease-in-out motion-reduce:transition-none hover:-translate-y-[3px] hover:shadow-[0_9px_0_#df813c] active:translate-y-[3px] active:shadow-[0_2px_0_#df813c]"
                onClick={startQuiz}
              >
                🔄 Play Again
              </button>

            </div>
          )}

        </div>

      </section>
    </div>
  )
}

export default Alphabet
