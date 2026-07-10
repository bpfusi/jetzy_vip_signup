import Layout from './Layout'
import { useNavigate } from 'react-router-dom'

export default function Success() {
  const navigate = useNavigate();

  return (
    <Layout>
      <div
        className="w-full max-w-[480px] rounded-2xl p-10 mx-4 text-center"
        style={{ backgroundColor: 'rgba(14, 7, 2, 0.72)' }}
      >
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#F5A623]/10 border border-[#F5A623]/25 mx-auto mb-6">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#F5A623"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h2 className="text-white text-[26px] font-bold tracking-tight mb-3">
          You're in. Welcome to the club.
        </h2>
        <p className="text-white/60 text-[15px] leading-relaxed mb-8">
          We've sent your private access link to your inbox. Tap below to get started.
        </p>

        <a
          href = "https://mail.google.com"
          className="px-8 py-[13px] rounded-full bg-[#F5A623] text-[#1A0E07] text-[14px] font-semibold tracking-wide
                    transition-[background-color] duration-200
                    hover:bg-[#e09520]
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] focus-visible:ring-offset-2
                    active:scale-[0.97]"
        >
          Open Email to Download
        </a>
      </div>
    </Layout>
  )
}
