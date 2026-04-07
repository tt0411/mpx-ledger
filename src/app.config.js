module.exports = {
  pages: [
    './pages/tabs/bill/index',
    './pages/tabs/stats/index',
    './pages/tabs/mine/index',
    './pages/entry/index',
    './pages/voice/index',
    './pages/voice-confirm/index',
    './pages/book-manage/index'
  ],
  window: {
    navigationBarTextStyle: 'black',
    navigationBarBackgroundColor: '#ffffff',
    backgroundColor: '#f4f4f4'
  },
  tabBar: {
    custom: true,
    color: '#b8b8b8',
    selectedColor: '#ff8a1a',
    backgroundColor: '#ffffff',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/tabs/bill/index',
        text: '账单'
      },
      {
        pagePath: 'pages/tabs/stats/index',
        text: '统计'
      },
      {
        pagePath: 'pages/tabs/mine/index',
        text: '我的'
      }
    ]
  },
  usingComponents: {
    'van-button': '@vant/weapp/button/index',
    'van-nav-bar': '@vant/weapp/nav-bar/index',
    'van-cell': '@vant/weapp/cell/index',
    'van-field': '@vant/weapp/field/index',
    'van-icon': '@vant/weapp/icon/index',
    'van-popup': '@vant/weapp/popup/index',
    'van-radio': '@vant/weapp/radio/index',
    'van-radio-group': '@vant/weapp/radio-group/index',
    'van-tag': '@vant/weapp/tag/index',
    'van-empty': '@vant/weapp/empty/index'
  }
}
