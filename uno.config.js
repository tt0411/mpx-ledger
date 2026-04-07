const { defineConfig } = require('unocss')
const presetMpx = require('@mpxjs/unocss-base')

module.exports = defineConfig({
  include: [/\.mpx($|\?)/],
  theme: {
    colors: {
      /** 主题色 */
      primary: '#F39C3E',
      /** 主字体色 */
      main: '#333333',
      /** 副字体色 */
      sub: '#666666',
    },
  },
  presets: [
      presetMpx({
        // baseFontSize: 4 
      })
  ],
  shortcuts: [
    ['flex-col-center', 'flex flex-col items-center justify-center'],
    ['flex-center', 'flex items-center justify-center'],
  ],
})
