import Layout from './Layout'
import { useNavigate } from 'react-router-dom'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <Layout>
      <div className="flex flex-col items-center text-center max-w-[1100px] gap-6 -translate-y-4">
        <div className="px-5 py-2 rounded-full bg-white/[0.13] border border-white/20 backdrop-blur-sm text-white text-[15px] font-light tracking-wide">
          Join 50,000+ global travelers
        </div>

        <h1
          className="text-white text-[44px] md:text-[76px] leading-[1.08] font-normal md:whitespace-nowrap"
          style={{ fontFamily: '"Playfair Display", serif' }}
        >
          Travel The World, Better Connected
        </h1>

        <p
          className="text-[17px] leading-[1.7] max-w-[520px] font-light"
          style={{ color: 'rgba(255,255,255,0.82)' }}
        >
          Join the exclusive circle of global explorers. Unlock VIP perks, local secrets,
          and a community that turns every trip into an adventure.
        </p>

        <button
          onClick={() => navigate('/signup')}
          className="mt-2 px-10 py-[14px] rounded-full bg-[#F5A623] text-[#1A0E07] text-[15px] font-semibold tracking-wide
                    transition-[background-color,box-shadow] duration-200
                    hover:bg-[#e09520]
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] focus-visible:ring-offset-2
                    active:scale-[0.97]"
        >
          Signup for Jetzy VIP
        </button>
      </div>
    </Layout>
  )
}
