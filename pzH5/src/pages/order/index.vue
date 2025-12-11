<template>
    <div class="container">
      <div class="header">我的订单</div>
      <van-tabs @change="onClickTab" v-model:active="active">
        <van-tab title="全部" name=""/>
        <van-tab title="待支付" name="1"/>
        <van-tab title="待服务" name="2"/>
        <van-tab title="已完成" name="3"/>
        <van-tab title="已取消" name="4"/>
      </van-tabs>
      <van-row @click="goDetail(item)" v-for="item in order" :key="item.out_trade_no">
        <van-col span="5">
          <van-image width="50" height="50" radius="5" :src="item.serviceImg"/>
        </van-col>
        <van-col span="14">
          <div class="text1">
            {{ item.service_name }}
          </div>
          <div class="text2">
            <div>{{ item.hospital_name }}</div>
            <div>预约时间:{{ item.starttime }}</div>
          </div>
        </van-col>
        <van-col :style="{color:colorMap[item.trade_state]}" span="5">
            {{ item.trade_state }}
            <counter :second="item.timer" v-if="item.trade_state==='待支付'"/>
        </van-col>
      </van-row>
    </div>
</template>
<script setup>
import {getCurrentInstance, ref,onMounted} from 'vue'
import counter from '../../components/counter.vue'
import { useRouter,useRoute } from 'vue-router'
const router=useRouter()
const route=useRoute()
const colorMap={
  '待支付':'#ffa200',
  '待服务':'#1da6fd',
  '已完成':'#21c521',
}
const order=ref([])




onMounted(() => {
  // 获取路由参数 active
  const activeParam = route.query.active;
  if (activeParam) {
    active.value = activeParam; // 设置选中标签
    getOrderList(activeParam); // 请求对应状态的订单
  } else {
    getOrderList(''); // 默认请求全部订单
  }
});

//获取当前vue实例
const {proxy}=getCurrentInstance()

//获取订单列表
const getOrderList=async(state)=>{
  if (typeof state !== 'string') {
    console.error('state 参数类型错误，期望字符串');
    return;
  }
  const {data}=await proxy.$api.orderList({ state })
  // console.log(data);
  data.data.forEach(item=>{
    item.timer=item.order_start_time+7200000-Date.now()
  })
  order.value=data.data
}

const onClickTab = (name) => {
  console.log('点击的标签项：', name); 
  getOrderList(name);
};


//跳转详情
const goDetail=(item)=>{
  router.push(`/detail?oid=${item.out_trade_no}`)
}
const active =ref("")
</script>
<style lang="less" scoped>
.container {
    background-color: #f0f0f0;
    height: 100vh;
  }
  .header {
    background-color: #fff;
    line-height: 40px;
    text-align: center;
  }
  .van-row {
    background-color: #fff;
    padding: 10px;
    margin: 5px;
    border-radius: 5px;
    .text1 {
      font-size: 16px;
      line-height: 25px;
      font-weight: bold;
    }
    .text2 {
      font-size: 14px;
      line-height: 20px;
      color: #999999;
    }
  }
  .bottom-text {
    line-height: 50px;
    text-align: center;
    color: #999999;
  }
</style>