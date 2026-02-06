import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { Navbar } from '@/widgets/Navbar/ui/Navbar'
import { Footer } from '@/widgets/Footer/ui/Footer'
import { Spinner } from '@/shared/ui/Spinner'

export function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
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
      <Footer />
    </div>
  )
}
