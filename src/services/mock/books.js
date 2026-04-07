const delay = (ms = 120) => new Promise(resolve => setTimeout(resolve, ms))

const books = [
  {
    id: 'book_family',
    name: '家庭日常',
    creatorName: 'Alex',
    memberCount: 3,
    role: 'admin',
    monthExpense: 4386.5,
    monthIncome: 6200
  },
  {
    id: 'book_trip',
    name: '清明旅行',
    creatorName: 'Alex',
    memberCount: 2,
    role: 'member',
    monthExpense: 1520,
    monthIncome: 0
  }
]

const membersByBookId = {
  book_family: [
    { id: 'u1', name: 'Alex', role: 'admin' },
    { id: 'u2', name: 'Mia', role: 'admin' },
    { id: 'u3', name: 'Leo', role: 'member' }
  ],
  book_trip: [
    { id: 'u1', name: 'Alex', role: 'admin' },
    { id: 'u2', name: 'Mia', role: 'member' }
  ]
}

let currentBookId = 'book_family'

export async function getBookList() {
  await delay()
  return books
}

export async function getCurrentBook() {
  await delay()
  return books.find(item => item.id === currentBookId) || books[0]
}

export async function setCurrentBook(id) {
  await delay(80)
  currentBookId = id
  return getCurrentBook()
}

export async function getBookMembers(bookId) {
  await delay()
  return membersByBookId[bookId] || []
}

export async function createBook(name) {
  await delay()
  const newBook = {
    id: `book_${Date.now()}`,
    name,
    creatorName: 'Alex',
    memberCount: 1,
    role: 'admin',
    monthExpense: 0,
    monthIncome: 0
  }
  books.unshift(newBook)
  membersByBookId[newBook.id] = [{ id: 'u1', name: 'Alex', role: 'admin' }]
  currentBookId = newBook.id
  return newBook
}
