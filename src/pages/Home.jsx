
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getModules } from '../services/api'

// Module card colours
const moduleColorClasses = {
  purple: {
    card: 'bg-[#f3edff] border-[#e7dafa]',
    icon: 'bg-[#e5d7ff]',
  },
  blue: {
    card: 'bg-[#eaf4ff] border-[#d7e9ff]',
    icon: 'bg-[#d5eaff]',
  },
  pink: {
    card: 'bg-[#fff0f5] border-[#ffe0eb]',
    icon: 'bg-[#ffdce9]',
  },
  orange: {
    card: 'bg-[#fff3e6] border-[#ffe5c8]',
    icon: 'bg-[#ffe2c0]',
  },
  green: {
    card: 'bg-[#eaf9ef] border-[#d6f0df]',
    icon: 'bg-[#d4f0dd]',
  },
  red: {
    card: 'bg-[#fff0ed] border-[#ffe0d9]',
    icon: 'bg-[#ffddd5]',
  },
  yellow: {
    card: 'bg-[#fff9e5] border-[#f8edc4]',
    icon: 'bg-[#f9edbd]',
  },
}

// Display information for each database module
const moduleDisplayInfo = {
  alphabets: {
    subtitle: 'Learn A to Z',
    icon: '🔤',
    color: 'purple',
    route: '/alphabets',
  },
  numbers: {
    subtitle: 'Count and Learn',
    icon: '🔢',
    color: 'blue',
    route: '/numbers',
  },
  colours: {
    subtitle: 'Explore Colours',
    icon: '🎨',
    color: 'pink',
    route: '/colours',
  },
  animals: {
    subtitle: 'Meet the Animals',
    icon: '🦁',
    color: 'orange',
    route: '/animals',
  },
  shapes: {
    subtitle: 'Discover Shapes',
    icon: '🔺',
    color: 'green',
    route: '/shapes',
  },
  fruits: {
    subtitle: 'Yummy Fruits',
    icon: '🍎',
    color: 'red',
    route: '/fruits',
  },
  vegetables: {
    subtitle: 'Healthy Vegetables',
    icon: '🥕',
    color: 'yellow',
    route: '/vegetables',
  },
}


function Home() {
  const [modules, setModules] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchModules = async () => {
      try {
        const data = await getModules()

        if (data.success && Array.isArray(data.modules)) {
          const formattedModules = data.modules.map((module) => {
            const displayInfo = moduleDisplayInfo[module.module_code]

            return {
              ...module,
              ...displayInfo,
            }
          }).filter((module) => module.is_active === 1)

          setModules(formattedModules)
        } else {
          setError('Unable to load learning modules.')
        }
      } catch (err) {
        setError('Could not connect to the learning modules.')
      } finally {
        setLoading(false)
      }
    }

    fetchModules()
  }, [])


  return (
    <div className="w-full overflow-hidden bg-[#fffaf5] text-[#333] [&_a]:no-underline">

      {/* Navigation Bar */}
      <header className="w-full min-h-[78px] px-[5%] sm:px-[7%] py-[15px] flex flex-wrap sm:flex-nowrap items-center justify-between bg-white shadow-[0_2px_12px_rgba(0,0,0,0.05)] gap-5">

        <a href="#home" className="flex items-center gap-[10px] text-[#6146c7] text-[20px] sm:text-[23px] font-medium">
          <span className="text-[30px]">📚</span>
          <span>Little <strong>Learners</strong></span>
        </a>

        <nav className="order-3 sm:order-none w-full sm:w-auto flex justify-center gap-5 sm:gap-8">
          <a href="#home" className="text-[#555] font-semibold text-xs sm:text-sm hover:text-[#7954db]">Home</a>
          <a href="#about" className="text-[#555] font-semibold text-xs sm:text-sm hover:text-[#7954db]">About</a>
          <a href="#modules" className="text-[#555] font-semibold text-xs sm:text-sm hover:text-[#7954db]">Learning Modules</a>
        </nav>

        <a href="#login" className="bg-[#7553d9] text-white px-[13px] py-[10px] sm:px-5 sm:py-3 rounded-[25px] text-[11px] sm:text-[13px] font-semibold">
          Parent / Teacher Login
        </a>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-[490px] px-[7%] py-[50px] md:px-[6%] md:py-[55px] lg:px-[9%] lg:py-[65px] flex flex-col sm:flex-row text-center sm:text-left items-center justify-between gap-[35px] bg-[linear-gradient(120deg,#f1eaff,#fff0e9)]"
      >
        <div className="max-w-[570px]">

          <span className="inline-block bg-white text-[#7853d6] px-[17px] py-[10px] rounded-[25px] text-[13px] font-semibold mb-[22px]">
            🌟 Learning is an Adventure!
          </span>

          <h1 className="text-center sm:text-left text-[#373052] text-[42px] sm:text-[clamp(38px,5vw,60px)] font-bold leading-[1.15] mb-5">
            Little Steps,
            <br />
            <span className="text-[#8058df]">Big Discoveries!</span>
          </h1>

          <p className="text-center sm:text-left text-[#666] text-[14px] sm:text-[16px] leading-[1.8] max-w-[500px] mb-7">
            Welcome to Little Learners, a fun and interactive
            learning world where children can explore, play
            and discover something new every day!
          </p>

          <a
            href="#modules"
            className="inline-block bg-[#7954db] text-white px-[25px] py-[15px] rounded-[30px] font-semibold shadow-[0_5px_15px_rgba(121,84,219,0.2)] hover:bg-[#6240c1] hover:-translate-y-0.5 transition"
          >
            Explore Learning →
          </a>

          <div className="mt-5 mb-[15px] sm:mb-0 text-[#777] text-[13px]">
            🎈 Designed for curious little minds
          </div>
        </div>

        <div className="flex justify-center items-center flex-1">
          <div className="w-[200px] h-[200px] sm:w-[230px] sm:h-[230px] lg:w-[300px] lg:h-[300px] rounded-full bg-white relative flex justify-center items-center shadow-[0_15px_40px_rgba(110,80,180,0.12)]">
            <div className="text-[80px] sm:text-[90px] lg:text-[115px]">📖</div>
            <div className="absolute text-[35px] top-[25px] right-[30px]">⭐</div>
            <div className="absolute text-[35px] bottom-[45px] left-5">✨</div>
            <div className="absolute text-[35px] top-[65px] left-[15px]">🌈</div>
            <div className="absolute bottom-[30px] right-[25px] text-[40px]">✏️</div>
          </div>
        </div>
      </section>

      {/* Learning Modules */}
      <section
        id="modules"
        className="px-[5%] py-[55px] sm:px-[8%] sm:py-[75px]"
      >
        <div className="text-center mb-[45px]">

          <span className="text-[#7954db] text-xs font-extrabold tracking-[1.5px]">
            🎯 LET'S START LEARNING
          </span>

          <h2 className="text-[25px] sm:text-[32px] font-bold text-[#373052] my-3">
            Explore Our Learning World
          </h2>

          <p className="text-[#777] text-[15px]">
            Choose your favourite topic and start discovering!
          </p>
        </div>

        {loading && (
          <p className="text-center text-[#7954db] font-semibold py-10">
            Loading learning modules...
          </p>
        )}

        {error && (
          <p className="text-center text-red-500 font-semibold py-10">
            {error}
          </p>
        )}

        {!loading && !error && modules.length === 0 && (
          <p className="text-center text-gray-500 py-10">
            No learning modules are currently available.
          </p>
        )}

        {!loading && !error && modules.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[15px] sm:gap-[22px]">
            {loading && <p>Loading learning modules...</p>}
            {error && <p className="text-red-500">{error}</p>}

            {modules.map((module) => {

              const info = moduleDisplayInfo[module.module_code]

              if (!info) return null

              const colors = moduleColorClasses[info.color]

              return (
                <Link
                  to={info.route}
                  key={module.module_id}
                  className={`px-5 py-[25px] rounded-[20px] text-center border transition duration-250 ease-in-out hover:-translate-y-1.5 hover:shadow-[0_10px_25px_rgba(0,0,0,0.08)] ${colors.card}`}
                >

                  <div className={`w-[85px] h-[85px] rounded-[22px] flex items-center justify-center text-[45px] mx-auto mb-[18px] ${colors.icon}`}>
                    {info.icon}
                  </div>

                  <h3 className="text-[20px] font-bold text-[#373052] mb-1.5">
                    {module.module_name}
                  </h3>

                  <h4 className="text-xs font-bold text-[#7954db] mb-3">
                    {info.subtitle}
                  </h4>

                  <p className="text-[13px] text-[#777] leading-[1.6] min-h-[42px]">
                    {module.description}
                  </p>

                  <span className="inline-block mt-[15px] text-[11px] text-[#7954db] font-bold">
                    Start Learning →
                  </span>

                </Link>
              )
            })}

          </div>
        )}
      </section>

      {/* About Section */}
      <section
        id="about"
        className="mx-[5%] my-[10px] sm:mx-[8%] sm:my-5 px-5 py-[30px] sm:p-[45px] bg-[#eee8ff] rounded-[25px] flex flex-col sm:flex-row text-center sm:text-left items-center gap-[30px]"
      >
        <div className="text-[85px]">🚀</div>

        <div>
          <span className="text-[#7954db] text-xs font-extrabold tracking-[1px]">
            LEARN • PLAY • GROW
          </span>

          <h2 className="text-[#373052] text-[23px] sm:text-[27px] font-bold my-3">
            A Happy Place to Learn and Explore!
          </h2>

          <p className="text-[#666] leading-[1.8] text-sm max-w-[750px]">
            Little Learners makes early childhood education
            enjoyable through interactive activities, colourful
            visuals, tracing exercises, quizzes and fun learning
            experiences.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-[5%] py-[55px] sm:px-[8%] sm:py-[75px]">

        <div className="text-center mb-[45px]">
          <span className="text-[#7954db] text-xs font-extrabold tracking-[1.5px]">
            💡 LEARNING MADE FUN
          </span>

          <h2 className="text-[25px] sm:text-[32px] font-bold text-[#373052] my-3">
            Discover, Practise and Grow
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {[
            ['🎮', 'Interactive Learning', 'Learn through engaging activities and games.'],
            ['✏️', 'Fun Tracing', 'Practise writing letters and numbers.'],
            ['🏆', 'Track Progress', 'Follow learning progress and achievements.'],
            ['🔊', 'Audio Learning', 'Explore words, letters and sounds.'],
          ].map(([icon, title, description]) => (
            <div
              key={title}
              className="text-center px-[18px] py-[30px] bg-white rounded-[18px] shadow-[0_5px_20px_rgba(0,0,0,0.04)]"
            >
              <span className="text-[42px]">{icon}</span>

              <h3 className="mt-[15px] mb-[10px] text-[#373052] text-[17px] font-bold">
                {title}
              </h3>

              <p className="text-[#777] text-[13px] leading-[1.6]">
                {description}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#373052] text-white text-center px-[15px] py-[35px] sm:px-5 sm:py-10">

        <div className="text-[24px] font-bold mb-3">
          📚 Little Learners
        </div>

        <p className="text-[#ddd] mb-[18px] text-sm">
          Making learning fun, one little step at a time! 💜
        </p>

        <span className="text-[#bbb] text-xs">
          © {new Date().getFullYear()} Little Learners.
          All rights reserved.
        </span>

      </footer>

    </div>
  )
}

export default Home
