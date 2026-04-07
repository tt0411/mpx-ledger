import {
  getBookList,
  getCurrentBook,
  setCurrentBook,
  getBookMembers,
  createBook
} from '../mock/books'

export function fetchBookList() {
  return getBookList()
}

export function fetchCurrentBook() {
  return getCurrentBook()
}

export function switchBook(bookId) {
  return setCurrentBook(bookId)
}

export function fetchBookMembers(bookId) {
  return getBookMembers(bookId)
}

export function createNewBook(name) {
  return createBook(name)
}
