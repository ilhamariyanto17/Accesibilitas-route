import Header from './Header.jsx'
import SidebarLeft from './SidebarLeft.jsx'
import SidebarRight from './SidebarRight.jsx'
import MobileDrawer from './MobileDrawer.jsx'
import FooterCriteria from './FooterCriteria.jsx'

import { useRouteAnimation }
  from '../../hooks/useRouteAnimation.js'

export default function MainLayout({
  children,
}) {
  useRouteAnimation()

  return (
    <div
      className="
        flex flex-col
        h-screen
        overflow-hidden
      "
      style={{
        background:
          'linear-gradient(180deg, #f8fafc, #eef2f7)',
      }}
    >
      {/* HEADER */}
      <Header />

      {/* CONTENT */}
      <div
        className="
          flex-1
          flex
          gap-3
          p-3
          pb-0
          overflow-hidden
          min-h-0
        "
      >
        {/* LEFT */}
        <SidebarLeft />

        {/* MAP */}
        <main
          className="
            flex-1
            min-w-0
            min-h-0
            overflow-hidden
          "
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.72), rgba(255,255,255,0.45))',

            border:
              '1px solid rgba(226,232,240,0.8)',

            borderRadius: '24px',

            backdropFilter:
              'blur(14px)',

            boxShadow:
              '0 10px 30px rgba(15,23,42,0.06)',
          }}
        >
          {children}
        </main>

        {/* RIGHT */}
        <SidebarRight />
      </div>

      {/* FOOTER */}
      <FooterCriteria />

      {/* MOBILE */}
      <MobileDrawer />
    </div>
  )
}