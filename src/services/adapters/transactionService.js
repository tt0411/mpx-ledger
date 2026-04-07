import {
  getRecentTransactions,
  createTransaction,
  getBookSummary,
  categoryOptions
} from '../mock/transactions'

export function fetchRecentTransactions(bookId) {
  return getRecentTransactions(bookId)
}

export function createTransactionRecord(payload) {
  return createTransaction(payload)
}

export function fetchBookSummary(bookId) {
  return getBookSummary(bookId)
}

export function fetchCategoryOptions(type) {
  return Promise.resolve(categoryOptions[type] || [])
}
