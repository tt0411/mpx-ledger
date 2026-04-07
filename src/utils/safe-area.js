export function getSafeAreaMetrics(mpxInstance) {
  const systemInfo = typeof mpxInstance.getSystemInfoSync === 'function'
    ? mpxInstance.getSystemInfoSync()
    : {}
  const statusBarHeight = Number(systemInfo.statusBarHeight || 20)

  let menuRect = null
  if (typeof mpxInstance.getMenuButtonBoundingClientRect === 'function') {
    menuRect = mpxInstance.getMenuButtonBoundingClientRect()
  }

  const capsuleWidth = Number((menuRect && menuRect.width) || 88)
  const capsuleHeight = Number((menuRect && menuRect.height) || 32)
  const capsuleTop = Number((menuRect && menuRect.top) || (statusBarHeight + 6))
  const capsuleTopOffset = Math.max(4, capsuleTop - statusBarHeight)
  const navBarHeight = capsuleHeight + capsuleTopOffset * 2

  return {
    statusBarHeight,
    capsuleWidth,
    capsuleHeight,
    capsuleTopOffset,
    navBarHeight,
    capsuleReserve: capsuleWidth + 24
  }
}
