<template>
  <div class="common-layout">
    <!-- 外层容器：水平排列（侧边栏 + 主内容） -->
    <el-container> 
      <!-- 侧边栏区域 -->
      <el-aside :width="isCollapse ? '64px' : '230px'">  
        <Aside />
      </el-aside>
      <!-- 主内容容器：垂直排列（Header + Main） -->
      <el-container direction="vertical"> 
        <!-- 头部区域（用 el-header 包裹，利用内置样式） -->
        <el-header style="padding: 0;"> 
          <Header />
        </el-header>
        <!-- 主体内容区域 -->
        <el-main> 
          <RouterView />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup>
import Aside from '../components/aside.vue'
import Header from '../components/navHeader.vue'
import { useStore } from 'vuex';
import {computed,onMounted} from 'vue'
import { useRouter } from 'vue-router';
import { userGetMenu } from '../api';
const store = useStore();
const isCollapse = computed(() => store.state.menu.isCollapse)

const router = useRouter()

// 动态注册路由的核心函数
// const initDynamicRoutes = async () => {
//   try {
//     const res = await userGetMenu()
//     console.log('接口响应数据:', res.data); // 打印接口返回，确认结构

//     // 关键：根据实际接口结构调整解析路径
//     // 情况1：接口直接返回菜单数组（res.data 就是菜单列表）
//     // let menuList = res.data; 
    
//     // 情况2：若接口返回 { data: [...] }，则用这个：
//     let menuList = res.data.data;

//     // 验证是否获取到菜单数组
//     if (!Array.isArray(menuList) || menuList.length === 0) {
//       ElMessage.error('未获取到菜单数据');
//       return;
//     }

//     // 组件映射表：label → 组件路径（根据你的实际文件调整）
//     const componentMap = {
//     // 路径改成 @/views/dashboard/index.vue ，和实际文件路径一致
//     '控制台': () => import('@/views/dishboard/index.vue'), 
//     '账号管理': () => import('@/views/auth/admin/index.vue'),
//     '菜单管理': () => import('@/views/auth/group/index.vue'),
//     '陪护管理': () => import('@/views/vppz/staff/index.vue'),
//     // 其他菜单对应的组件导入...
// }

//     // 递归转换菜单为路由规则
//     const mapMenuToRoutes = (menuItems) => {
//       return menuItems.map(item => {
//         // 匹配组件
//         const component = componentMap[item.label];
//         if (!component) {
//           console.warn(`未找到组件: ${item.label}`);
//           return null;
//         }

//         // 生成路由路径（简洁版）
//         const pathMap = {
//           '控制台': '/dashboard',
//           '账号管理': '/auth/admin',
//           '菜单管理': '/auth/group',
//           '陪护管理': '/vppz/staff',
//           '订单管理': '/vppz/order'
//         };
//         const path = pathMap[item.label] || `/${item.label}`;

//         // 构造路由
//         const route = {
//           path,
//           name: item.label,
//           meta: { 
//             id: item.id, 
//             name: item.label,
//             describe: `这是${item.label}页面` // 补充描述
//           },
//           component
//         };

//         // 处理子路由
//         if (item.children && item.children.length > 0) {
//           route.children = mapMenuToRoutes(item.children);
//         }

//         return route;
//       }).filter(Boolean);
//     };

//     // 转换并添加路由
//     const dynamicRoutes = mapMenuToRoutes(menuList);
//     dynamicRoutes.forEach(route => {
//       router.addRoute('main', route); // 添加到name为'main'的父路由
//     });

//     // 存储菜单到localStorage（供router.js重定向使用）
//     localStorage.setItem('v3pz', JSON.stringify({
//       menu: { routerList: dynamicRoutes }
//     }));

//     // 重定向到第一个菜单
//     if (dynamicRoutes.length > 0) {
//       router.replace(dynamicRoutes[0].path);
//     }

//   } catch (error) {
//     console.error('动态路由失败:', error);
//     router.replace('/login');
//   }
// };

// onMounted(() => {
//   if (localStorage.getItem('pz_token')) {
//     initDynamicRoutes();
//   } else {
//     router.replace('/login');
//   }
// });
</script>

<style lang="less" scoped>
.common-layout {
  height: 100%;
  /* 清除默认内外边距，避免影响布局 */
  margin: 0; 
  padding: 0; 
  .el-container {
    height: 100%;
  }
}
</style>