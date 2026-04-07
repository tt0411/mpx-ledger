import { getStats } from '../mock/transactions'

export function fetchBookStats(bookId) {
  return getStats(bookId)
}
