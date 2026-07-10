import bgImage from './assets/ender-vatan-vzu-CXpBUTA-unsplash 1.png'
import vipIcon from './assets/icon-park-outline_vip-one.png'

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <img
        src={bgImage}
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-[#140A04]/50" />

      <div className="relative z-10 flex flex-col items-center h-full px-4">
        <div className="flex items-center gap-3 pt-8 shrink-0">
          <img src={vipIcon} alt="Jetzy VIP" className="w-7 h-7" />
          <span
            className="text-white text-lg font-light tracking-[0.22em] uppercase"
            style={{ fontFamily: 'system-ui, sans-serif' }}
          >
            Jetzy VIP
          </span>
        </div>

        <div className="flex-1 flex items-center justify-center w-full py-8">
          {children}
        </div>
      </div>
    </div>
  )
}
