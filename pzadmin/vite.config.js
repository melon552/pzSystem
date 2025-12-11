import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'


// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    AutoImport({
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      resolvers: [ElementPlusResolver()],
    }),
  ],
  // server: {
  //   port: 5173, // 开发环境端口（可选，默认就是5173）
  //   proxy: {
  //     // 代理所有请求（匹配所有路径）
  //     '/': {
  //       target: 'https://v3pz.itndedu.com/v3pz', // 后端接口的基础地址
  //       changeOrigin: true, // 开启跨域代理（关键）
  //       // 开发环境下，代理请求到目标地址；生产环境不代理
  //       bypass: (req, res, proxyOptions) => {
  //         if (process.env.NODE_ENV === 'production') {
  //           return req.url; // 生产环境直接返回原路径
  //         }
  //       }
  //     }
  //   }
  // }
})


