import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { NavbarAuth } from '@/widgets/Navbar/ui/NavbarAuth'
import { Spinner } from '@/shared/ui/Spinner'

export function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <NavbarAuth />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center">
              <Spinner size="lg" />
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
    </div>
  )
}
