<template>

  <div class="all" v-if="!isLoading" >
    <!-- 今天 -->
     <div class="today">
      <!-- 左边pic -->
       <div class="left" >
        <img  
        :src="getMap(daily?.weather_code?.[0])?.img" alt="">
       </div>

       <!-- 右边详细 -->
       <div class="right">
        <p class="position">绵阳 涪城区</p>
        <p class="font temp">今日平均气温：{{daily.temperature_2m_mean?.[0]  }}°</p>
        <p class="font top">最高气温：{{ daily.temperature_2m_max?.[0] }}°</p>
        <p class="font low">最低气温：{{ daily.temperature_2m_min?.[0] }}°</p>
        <p class="weather">{{getMap(daily?.weather_code?.[0])?.text}}</p>
        <div class="cloths">{{ getMap(daily?.weather_code?.[0])?.clothes }}</div>
       </div>
     </div>


     <!-- 明天 -->
      <div class="tom">
        <span class="date">明日</span>
        <p class="tom-weather">气温：{{daily.temperature_2m_mean?.[1]  }}</p>
        <p class="tom-temp">{{getMap(daily?.weather_code?.[1])?.text  }}</p>
      </div>

      <!-- 后天 -->
       <div class="further">
        <span  class="date">后天</span>
         <p class="fur-weather">气温：{{daily.temperature_2m_mean?.[2]  }}</p>
        <p class="fur-temp">{{getMap(daily?.weather_code?.[2])?.text  }}</p>
       </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const map = [
  { code: 0, text: '晴天', img: '/weather-img/晴天.jpg', clothes: '穿短袖，注意防晒哦~' },
  { code: 1, text: '晴天', img: '/weather-img/晴天.jpg', clothes: '穿短袖，注意防晒哦·~' },
  
  { code: 2, text: '多云', img: '/weather-img/多云.png', clothes: '穿长袖，舒适百搭哦~' },
  { code: 3, text: '阴天', img: '/weather-img/阴天.jpg', clothes: '穿薄外套，不冷不热哦~' },
  
  { code: 45, text: '雾', img: '/weather-img/多雾.png', clothes: '穿外套，出行注意安全哦~' },
  { code: 48, text: '雾', img: '/weather-img/多雾.png', clothes: '穿外套，出行注意安全哦~' },
  
  { code: 61, text: '小雨', img: '/weather-img/小雨.png', clothes: '记得带雨伞哦~' },
  { code: 63, text: '中雨', img: '/weather-img/小雨.png', clothes: '记得带雨伞哦~' },
  
  { code: 80, text: '阵雨', img: '/weather-img/阵雨.png', clothes: '随身带伞，随时可能下雨哦~' },
  
  { code: -1, text: '未知', img: '/weather-img/多云.png', clothes: '随便穿~' }
]


const getMap=(code)=>{
  return map.find(item=>item.code==code)||map.at(-1)
}


const daily=ref({})
const isLoading=ref(true)

onMounted(async()=>{
try{

  // 返回接口包括timezone：时区信息，还有海拔高度，还有daily(文档勾选的天气代码 最高气温 最低气温的数字code)
  const res=await fetch("https://api.open-meteo.com/v1/forecast?latitude=31.4551&longitude=104.7569&daily=weather_code,temperature_2m_max,temperature_2m_min,temperature_2m_mean&hourly=temperature_2m&timezone=auto")
  const data=await res.json()
  daily.value=data.daily
  isLoading.value=false
}catch(err){
  alert('获取失败')
}

})
</script>

<style scoped>
.all {
  padding: 20px;
  color: white;
}
.today {
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  gap: 100px;
    margin-top: 20px;
  margin-bottom: 20px;
  height: 600px;
}
.left {
  /* background-color: #fff; */
  width: 600px;

  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
}
.left img {
  width: 80%;
  height: 100%;
  border-radius: 10px;
}
.right {
  position: relative;
   line-height: 3.0;
  /* background-color: #fff; */
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  color: #e9e3e3;
  border-radius: 10px;
}
.right .position{
 position: absolute;
 left: 0;
  top: 0;
  font-weight: 900;
  font-style: italic;
  font-size: 50px;
}
.right .font {
  margin: 5px 0;
}
.temp {
  font-size: 30px;
  font-weight: bold;
}



.tom, .further {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(255,255,255,0.1);
  padding: 15px;
  margin: 10px 0;
  border-radius: 8px;
}
.date {
  font-size: 16px;
}


/* 白天 */
 .right .position {
  color: #2c3e50; 
}
 .right .temp {
  color: #e67e22; 
}
 .right .top {
  color: #c0392b; 
}
 .right .low {
  color: #2980b9; 
}
 .right .weather {
  color: #34495e; 
}
 .right .cloths {
  color: #7f8c8d; 
}
 .tom, 
.further {
  background: rgba(0,0,0,0.05); 
}
.date,
.tom-weather,
 .tom-temp,
 .fur-weather,
 .fur-temp {
  color: #2c3e50; 
}

/* 黑 */
.dark .right .position {
  color: #f8f9fa;
}
.dark .right .temp {
  color: #ffd93d;
}
.dark .right .top {
  color: #ff6b6b;
}
.dark .right .low {
  color: #6bcbff;
}
.dark .right .weather {
  color: #e9ecef;
}
.dark .right .cloths {
  color: #adb5bd;
}
.dark .tom, 
.dark .further {
  background: rgba(255,255,255,0.1);
}
.dark .date,
.dark .tom-weather,
.dark .tom-temp,
.dark .fur-weather,
.dark .fur-temp {
  color: #f8f9fa;
}

</style>