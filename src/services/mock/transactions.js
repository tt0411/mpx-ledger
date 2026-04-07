const delay = (ms = 120) => new Promise(resolve => setTimeout(resolve, ms))

export const categoryOptions = {
  expense: ['餐饮', '日用', '交通', '娱乐', '医疗', '其他'],
  income: ['工资', '奖金', '转账', '红包', '其他']
}

const now = Date.now()

const transactionMap = {
  book_family: [
    {
      id: 't1',
      bookId: 'book_family',
      type: 'expense',
      amount: 82,
      category: '餐饮',
      note: '买菜和牛奶',
      memberName: 'Alex',
      occurredAt: now - 1000 * 60 * 60 * 2,
      source: 'manual'
    },
    {
      id: 't2',
      bookId: 'book_family',
      type: 'expense',
      amount: 36,
      category: '交通',
      note: '打车回家',
      memberName: 'Mia',
      occurredAt: now - 1000 * 60 * 60 * 6,
      source: 'voice_ai'
    },
    {
      id: 't3',
      bookId: 'book_family',
      type: 'income',
      amount: 5000,
      category: '工资',
      note: '月薪到账',
      memberName: 'Alex',
      occurredAt: now - 1000 * 60 * 60 * 24,
      source: 'manual'
    }
  ],
  book_trip: [
    {
      id: 't4',
      bookId: 'book_trip',
      type: 'expense',
      amount: 420,
      category: '交通',
      note: '高铁票',
      memberName: 'Alex',
      occurredAt: now - 1000 * 60 * 60 * 12,
      source: 'manual'
    }
  ]
}

export async function getRecentTransactions(bookId) {
  await delay()
  const list = transactionMap[bookId] || []
  return [...list].sort((a, b) => b.occurredAt - a.occurredAt)
}

export async function createTransaction(payload) {
  await delay()
  const record = {
    id: `t_${Date.now()}`,
    bookId: payload.bookId,
    type: payload.type,
    amount: Number(payload.amount),
    category: payload.category,
    note: payload.note || '',
    memberName: payload.memberName || 'Alex',
    occurredAt: payload.occurredAt || Date.now(),
    source: payload.source || 'manual',
    voiceTranscript: payload.voiceTranscript || ''
  }

  if (!transactionMap[payload.bookId]) {
    transactionMap[payload.bookId] = []
  }
  transactionMap[payload.bookId].unshift(record)
  return record
}

export async function getBookSummary(bookId) {
  await delay()
  const list = transactionMap[bookId] || []
  let expenseTotal = 0
  let incomeTotal = 0

  list.forEach(item => {
    if (item.type === 'expense') {
      expenseTotal += Number(item.amount)
    } else {
      incomeTotal += Number(item.amount)
    }
  })

  return {
    expenseTotal,
    incomeTotal,
    balance: incomeTotal - expenseTotal,
    count: list.length
  }
}

export async function getStats(bookId) {
  await delay()
  const list = transactionMap[bookId] || []

  const categoryExpenseMap = {}
  const memberCountMap = {}
  const memberExpenseMap = {}
  const dailyExpenseMap = {}

  list.forEach(item => {
    if (item.type === 'expense') {
      categoryExpenseMap[item.category] = (categoryExpenseMap[item.category] || 0) + Number(item.amount)
      memberExpenseMap[item.memberName] = (memberExpenseMap[item.memberName] || 0) + Number(item.amount)

      const date = new Date(item.occurredAt)
      const month = date.getMonth() + 1
      const day = date.getDate()
      const dateKey = `${date.getFullYear()}-${`${month}`.padStart(2, '0')}-${`${day}`.padStart(2, '0')}`
      if (!dailyExpenseMap[dateKey]) {
        dailyExpenseMap[dateKey] = {
          label: `${month}/${day}`,
          amount: 0
        }
      }
      dailyExpenseMap[dateKey].amount += Number(item.amount)
    }
    memberCountMap[item.memberName] = (memberCountMap[item.memberName] || 0) + 1
  })

  const categoryStats = Object.keys(categoryExpenseMap)
    .map(name => ({ name, amount: categoryExpenseMap[name] }))
    .sort((a, b) => b.amount - a.amount)

  const memberStats = Object.keys(memberCountMap)
    .map(name => ({
      name,
      count: memberCountMap[name],
      amount: memberExpenseMap[name] || 0
    }))
    .sort((a, b) => b.count - a.count)

  const dailyExpenseStats = Object.keys(dailyExpenseMap)
    .sort((a, b) => a.localeCompare(b))
    .slice(-7)
    .map(key => ({
      date: key,
      label: dailyExpenseMap[key].label,
      amount: dailyExpenseMap[key].amount
    }))

  return {
    categoryStats,
    memberStats,
    dailyExpenseStats
  }
}
