import vue from '@vitejs/plugin-vue';
import Components from 'unplugin-vue-components/vite';
import { VantResolver } from 'unplugin-vue-components/resolvers';
// import AutoImport from 'unplugin-auto-import/vite '

export default {
  server: {
    port: 5500
  },
  plugins: [
    vue(),
    // AutoImport({
    //   resolvers: [VantResolver()],
    // }),
    Components({
      resolvers: [VantResolver()],
      importStyle: 'css',
    }),
  ],
};
// export default {
//   server: {
//     port: 5500,
//     // 添加代理配置解决跨域问题
//     proxy: {
//       // 匹配以 '/api' 开头的请求
//       '/api': {
//         // 目标服务器地址（图片所在的服务器）
//         target: 'http://159.75.169.224',
//         // 允许跨域
//         changeOrigin: true,
//         // 支持WebSocket
//         ws: true,
//         // 路径重写：将 '/api' 替换为图片的实际路径前缀
//         pathRewrite: {
//           '^/api': '/uploads/20231105'
//         },
//         // 忽略HTTPS证书验证（解决证书不安全提示，仅开发环境使用）
//         http: {
//           rejectUnauthorized: false
//         }
//       }
//     }
//   },
//   plugins: [
//     vue(),
//     Components({
//       resolvers: [VantResolver()],
//       importStyle: 'css',
//     }),
//   ],
// };