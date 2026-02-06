export const APP_NAME = 'Reuse'

export const ROUTES = {
  HOME: '/',
  AUTH: '/auth',
  FEED: '/app/feed',
  ITEM_DETAIL: '/app/item/:id',
  CREATE_ITEM: '/app/item/create',
  EDIT_ITEM: '/app/item/edit/:id',
  MY_ITEMS: '/app/my-items',
  MESSAGES: '/app/messages',
  CHAT: '/app/chat/:chatId',
  RANKING: '/app/ranking',
  CHALLENGES: '/app/challenges',
  PROFILE: '/app/profile',
  USER_PROFILE: '/app/profile/:userId',
  NOTIFICATIONS: '/app/notifications',
  SETTINGS: '/app/settings',
  BADGES: '/app/badges',
  HISTORY: '/app/history',
} as const

export const CONDITIONS = [
  { id: 'nuevo', name: 'Nuevo' },
  { id: 'como_nuevo', name: 'Como nuevo' },
  { id: 'buen_estado', name: 'Buen estado' },
  { id: 'usado', name: 'Usado' },
  { id: 'para_reparar', name: 'Para reparar' },
]

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 12,
  MAX_PAGE_SIZE: 50,
}

export const QUERY_KEYS = {
  OFFERS: 'offers',
  OFFER_DETAIL: 'offer-detail',
  MY_OFFERS: 'my-offers',
  MY_INTERESTS: 'my-interests',
  CONVERSATIONS: 'conversations',
  MESSAGES: 'messages',
  EXCHANGES: 'exchanges',
  CHALLENGES: 'challenges',
  BADGES: 'badges',
  RANKING: 'ranking',
  NOTIFICATIONS: 'notifications',
  USER_PROFILE: 'user-profile',
}
