<template>
 <div class="home" @mousemove="moveEyes">
  <!-- pp+蓝莓 -->
   <div class="top">
    <div class="left">
      <h1>PocketPal</h1>
      <p>一个结合趣味与休闲的平台</p>
      <p>视觉与触感的双重feeling!</p>
    </div>

    <div class="right">
      <img src="/img//body.png" class="body" ref="bodyRey" alt="">
      <img src="/img///蓝莓眼球.png" class="eyes leyes" ref="leftEyeRey" alt="">
      <img src="/img///蓝莓眼球.png" class="eyes reyes" ref="rigthEyeRey" alt="">
    </div>
   </div>


   <!-- 介绍 -->

   <div class="function">
   <div class="list">
  
    <div class="box one">MUSIC
    <br>灵魂交响乐
    <br>共鸣你和我

    </div>
    <div class="box two">VIEW
      <br>光影织幻境
      <br>帧幕藏乾坤
    </div>
    <div class="box three">WEATHER
      <br>云卷藏朝暮
      <br>风舒定晴阴
    </div>
    <div class="box four">WORD
      <br>片言藏真知
      <br>一语抵千言
    </div>
   </div>
</div>

<!-- 结尾 -->
 <div class="github">
  <p>my github: https://github.com/oney111/PocketPal</p>
 </div>
 </div>

</template>

<script setup lang="ts" name="Homes">
import { ref } from 'vue';


const bodyRey=ref<HTMLImageElement|null>(null)
const leftEyeRey=ref<HTMLImageElement|null>(null)
const rigthEyeRey=ref<HTMLImageElement|null>(null)
 
// js写法 标定鼠标动态
const moveEyes=(e:MouseEvent)=>{
if (!bodyRey.value || !leftEyeRey.value || !rigthEyeRey.value) return;

const data=bodyRey.value.getBoundingClientRect()
const centerX=data.left+data.width/2
const centerY=data.top+data.height/2


let x=e.clientX-centerX;
let y=e.clientY-centerY;

const max=6
x=Math.max(-max,Math.min(max,x))
y=Math.max(-max,Math.min(max,y))

leftEyeRey.value.style.transform=`translate(${x}px, ${y}px)`;
rigthEyeRey.value.style.transform=`translate(${x}px, ${y}px)`;
 }
</script>


<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.home {
  width: 100%;
  min-height: 100vh;
  padding: 40px;
  display: flex;
  flex-direction: column;
  gap: 110px;
  /* background: #f8f9ff; */
}

.top{

  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0 auto;
  gap: 450px;
}
.left{
  font-style: italic;
  font-size: 40px;
line-height: 1.5;
}

.left h1{
  font-size: 70px;
  color: rgb(30, 30, 222);
  margin-bottom: 20px;
}

.right{
  width: 50%;
  position: relative;
  cursor:pointer;

}
.body{
  width: 300px;
  display: block;
}
.eyes{
  width: 52px;
  position: absolute;
 top: 153px;
 transition:transform 0.1s ease-out;
}
.dark .eyes{
  width: 52px;
  position: absolute;
 top: 153px;
 transition:transform 0.1s ease-out;
}
.leyes{
  
left: 87px;
}
.reyes{
  left: 166px;
}

.list{

  display: flex;
  gap: 80px;
  margin: 0px auto;
  width: 100%;
  max-width: 1400px;
  justify-content: center;
}
.box{
  color: var(--nav-text);
  font-style: italic;
  line-height: 2.0;
  padding: 30px;
position: relative;
width: 300px;
height: 200px;
background-color:var(--toggle-bg);
border-radius: 15px;
/* border: 1px solid #443f3f; */
overflow: hidden;
z-index: 1;
}

.dark .box{
  color: beige;
}
.box::before{

  content: '';
  position: absolute;
top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background-image: conic-gradient(transparent,transparent,transparent,var(--hover-color));
  animation: rotate 2s linear infinite;
  z-index: -2;
}

.box::after {
  content: attr(data-text);
  position: absolute;
  inset: 4px;
  
  background-color: var( --slide-bg);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: -1;
}

/* .box::before {
  background-image: conic-gradient(transparent, transparent, var(--slide-bg));
}
/* .two::before { */
  /* background-image: conic-gradient(transparent, transparent, var(--hover-color)); */
/* } */
/* .three::before {
  background-image: conic-gradient(transparent, transparent, var(--bg-content));
}
.four::before {
  background-image: conic-gradient(transparent, transparent, var(--slide-bg));
} */ 


.dark .box{

  background: var(--bg-content);
}
.dark .box::after {
  background:var(--bg-content);
}

.dark .box::before {
  background-image: conic-gradient(transparent, transparent, #00ccff);
}


.box div{
  z-index: 99;
}
@keyframes rotate {
    0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

</style>