import { createBrowserRouter, Navigate } from 'react-router-dom'
import { ProtectedRoute, GuestRoute, EmailVerificationPendingRoute, AdminRoute, StudentOnlyRoute } from './guards'
import { PublicLayout } from '../layouts/PublicLayout'
import { AppLayout } from '../layouts/AppLayout'

// Pages - lazy loaded
import { lazy } from 'react'

const LandingPage = lazy(() => import('@/pages/LandingPage/ui/LandingPage'))
const AuthPage = lazy(() => import('@/pages/AuthPage/ui/AuthPage'))
const EmailVerificationPendingPage = lazy(() => import('@/pages/EmailVerificationPendingPage/ui/EmailVerificationPendingPage'))
const VerifyEmailPage = lazy(() => import('@/pages/VerifyEmailPage/ui/VerifyEmailPage'))
const FeedPage = lazy(() => import('@/pages/FeedPage/ui/FeedPage'))
const ItemDetailPage = lazy(() => import('@/pages/ItemDetailPage/ui/ItemDetailPage'))
const CreateItemPage = lazy(() => import('@/pages/CreateItemPage/ui/CreateItemPage'))
const EditItemPage = lazy(() => import('@/pages/EditItemPage/ui/EditItemPage'))
const MyItemsPage = lazy(() => import('@/pages/MyItemsPage/ui/MyItemsPage'))
const ChatsListPage = lazy(() => import('@/pages/ChatsListPage/ui/ChatsListPage'))
const ChatPage = lazy(() => import('@/pages/ChatPage/ui/ChatPage'))
const RankingPage = lazy(() => import('@/pages/RankingPage/ui/RankingPage'))
const ChallengesPage = lazy(() => import('@/pages/ChallengesPage/ui/ChallengesPage'))
const ProfilePage = lazy(() => import('@/pages/ProfilePage/ui/ProfilePage'))
const NotificationsPage = lazy(() => import('@/pages/NotificationsPage/ui/NotificationsPage'))
const SettingsPage = lazy(() => import('@/pages/SettingsPage/ui/SettingsPage'))
const BadgesPage = lazy(() => import('@/pages/BadgesPage/ui/BadgesPage'))
const HistoryPage = lazy(() => import('@/pages/HistoryPage/ui/HistoryPage'))
const AdminPage = lazy(() => import('@/pages/AdminPage/ui/AdminPage'))

export const router = createBrowserRouter([
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
      {
        path: 'auth',
        element: (
          <GuestRoute>
            <AuthPage />
          </GuestRoute>
        ),
      },
      {
        path: 'email-verification-pending',
        element: (
          <EmailVerificationPendingRoute>
            <EmailVerificationPendingPage />
          </EmailVerificationPendingRoute>
        ),
      },
      {
        path: 'verify-email',
        element: <VerifyEmailPage />,
      },
    ],
  },
  {
    path: '/app',
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/app/feed" replace />,
      },
      {
        path: 'feed',
        element: <FeedPage />,
      },
      {
        path: 'item/:id',
        element: <ItemDetailPage />,
      },
      {
        path: 'item/create',
        element: (
          <StudentOnlyRoute>
            <CreateItemPage />
          </StudentOnlyRoute>
        ),
      },
      {
        path: 'item/edit/:id',
        element: (
          <StudentOnlyRoute>
            <EditItemPage />
          </StudentOnlyRoute>
        ),
      },
      {
        path: 'my-items',
        element: (
          <StudentOnlyRoute>
            <MyItemsPage />
          </StudentOnlyRoute>
        ),
      },
      {
        path: 'messages',
        element: (
          <StudentOnlyRoute>
            <ChatsListPage />
          </StudentOnlyRoute>
        ),
      },
      {
        path: 'chat/:chatId',
        element: (
          <StudentOnlyRoute>
            <ChatPage />
          </StudentOnlyRoute>
        ),
      },
      {
        path: 'ranking',
        element: <RankingPage />,
      },
      {
        path: 'challenges',
        element: (
          <StudentOnlyRoute>
            <ChallengesPage />
          </StudentOnlyRoute>
        ),
      },
      {
        path: 'profile',
        element: <ProfilePage />,
      },
      {
        path: 'profile/:userId',
        element: <ProfilePage />,
      },
      {
        path: 'notifications',
        element: <NotificationsPage />,
      },
      {
        path: 'settings',
        element: <SettingsPage />,
      },
      {
        path: 'badges',
        element: <BadgesPage />,
      },
      {
        path: 'history',
        element: <HistoryPage />,
      },
      {
        path: 'admin',
        element: (
          <AdminRoute>
            <AdminPage />
          </AdminRoute>
        ),
      },
    ],
  },
])
