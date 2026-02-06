export const ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  REFRESH: '/auth/refresh',
  VERIFY_EMAIL: '/auth/verify-email',
  RESEND_VERIFICATION: '/auth/resend-verification',
  ME: '/users/me',

  // Offers
  OFFERS: '/offers',
  OFFER_DETAIL: (id: string) => `/offers/${id}`,
  MY_OFFERS: '/offers/my-offers',
  CREATE_OFFER: '/offers',
  UPDATE_OFFER: (id: string) => `/offers/${id}`,
  DELETE_OFFER: (id: string) => `/offers/${id}`,

  // Interests
  INTEREST: (id: string) => `/interests/offers/${id}/interest`,
  MY_INTERESTS: '/interests/my-interests',

  // Conversations
  CONVERSATIONS: '/conversations',
  CONVERSATION: (id: string) => `/conversations/${id}`,
  START_CONVERSATION: (offerId: string) => `/conversations/start/${offerId}`,

  // Messages
  MESSAGES: (conversationId: string) => `/messages/conversation/${conversationId}`,
  SEND_MESSAGE: (conversationId: string) => `/messages/conversation/${conversationId}`,

  // Exchanges
  EXCHANGES: '/exchanges',
  MY_EXCHANGES: '/exchanges/my-exchanges',
  EXCHANGE: (id: string) => `/exchanges/${id}`,
  ACCEPT_EXCHANGE: (id: string) => `/exchanges/${id}/accept`,
  CONFIRM_EXCHANGE: (id: string) => `/exchanges/${id}/confirm`,
  CANCEL_EXCHANGE: (id: string) => `/exchanges/${id}/cancel`,
  RATE_EXCHANGE: (id: string) => `/exchanges/${id}/rate`,
  EXCHANGE_RATINGS: (id: string) => `/exchanges/${id}/ratings`,

  // Challenges
  CHALLENGES: '/challenges',
  ENROLL_CHALLENGE: (id: string) => `/challenges/${id}/enroll`,
  MY_CHALLENGES_ACTIVE: '/my-challenges/active',
  MY_CHALLENGES_COMPLETED: '/my-challenges/completed',

  // Badges
  BADGES_CATALOG: '/badges/catalog',
  MY_BADGES: '/badges/my-badges',
  USER_BADGES: (userId: string) => `/badges/user/${userId}`,

  // Ranking
  RANKING_GENERAL: '/ranking/general',
  RANKING_FACULTY: (facultyId: number) => `/ranking/faculty/${facultyId}`,
  MY_POSITION: '/ranking/my-position',

  // Notifications
  NOTIFICATIONS: '/notifications',
  NOTIFICATIONS_UNREAD: '/notifications/unread-count',
  MARK_READ: (id: string) => `/notifications/${id}/read`,
  MARK_ALL_READ: '/notifications/mark-all-read',

  // Preferences
  PREFERENCES: '/preferences',

  // Catalogs
  FACULTIES: '/faculties',
  CATEGORIES: '/categories',
  LOCATIONS: '/locations',

  // Admin - Users
  ADMIN_USERS: '/admin/users',
  ADMIN_USER: (id: string) => `/admin/users/${id}`,
  ADMIN_USER_STATUS: (id: string) => `/admin/users/${id}/status`,
  ADMIN_USER_ROLE: (id: string) => `/admin/users/${id}/role`,

  // Admin - Offers
  ADMIN_OFFERS: '/admin/offers',
  ADMIN_OFFER: (id: string) => `/admin/offers/${id}`,
  ADMIN_OFFER_STATUS: (id: string) => `/admin/offers/${id}/status`,

  // Reports
  REPORTS_TRANSACTIONS: '/reports/transactions',
  REPORTS_TRANSACTIONS_EXPORT: '/reports/transactions/export',
  REPORTS_AUDIT: '/reports/audit',
  REPORTS_AUDIT_EXPORT: '/reports/audit/export',
  REPORTS_TRIGGERS: '/reports/triggers',
  REPORTS_TRIGGERS_EXPORT: '/reports/triggers/export',

  // Statistics (Admin Dashboard)
  STATS_DASHBOARD: '/statistics/dashboard',
} as const
