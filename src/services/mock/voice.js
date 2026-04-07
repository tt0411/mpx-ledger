const delay = (ms = 180) => new Promise(resolve => setTimeout(resolve, ms))

function parseAmount(text) {
  const amountMatch = text.match(/(\d+(\.\d+)?)/)
  return amountMatch ? Number(amountMatch[1]) : 0
}

function parseType(text) {
  if (text.includes('收入') || text.includes('工资') || text.includes('到账')) {
    return 'income'
  }
  return 'expense'
}

function parseCategory(type, text) {
  if (type === 'income') {
    if (text.includes('工资')) return '工资'
    if (text.includes('奖金')) return '奖金'
    return '其他'
  }

  if (text.includes('菜') || text.includes('吃') || text.includes('奶茶')) return '餐饮'
  if (text.includes('地铁') || text.includes('打车') || text.includes('高铁')) return '交通'
  if (text.includes('药') || text.includes('医院')) return '医疗'
  if (text.includes('电影') || text.includes('游戏')) return '娱乐'
  return '其他'
}

export async function parseVoiceTranscript(text) {
  await delay()
  const type = parseType(text)
  return {
    transcript: text,
    type,
    amount: parseAmount(text),
    category: parseCategory(type, text),
    note: text,
    occurredAt: Date.now(),
    confidence: 0.86
  }
}
