<script setup>
import { useThemeStore } from './stores/theme';
import { RouterView ,RouterLink } from 'vue-router';
import Homes from './components/Homes.vue';
import Music from './components/Music.vue';
import Views from './components/Views.vue';
import Weathers from './components/Weathers.vue';
import Words from './components/Words.vue';
import { ref,onMounted } from 'vue';

const themeStore=useThemeStore()

const active=ref(0)
const hover=ref(0)

// 👇 只加这4行，纯原生，零报错，解决刷新滑块不动
onMounted(()=>{
  const path = window.location.pathname
  const map = { '/home':0, '/music':1, '/view':2, '/weather':3, '/word':4 }
  active.value = hover.value = map[path] || 0
})
</script>

<template>
 <!-- 全局添加直接切换 -->
  <div class="layout"  :class="{ dark: themeStore.isDark }">
<!-- 导航栏 -->
 <div class="nav">
  <div class="pp">
    <h1>PocketPal</h1>
  </div>

  <!-- 点击切换昼夜效果 -->
 <div class="toggle-btn" @click="themeStore.toggleTheme()">
  <!-- 滑块 -->
  <div class="circle">☀️</div>
</div>


<div class="nav_head">
<RouterLink to="/home"   class="nav_home"
 @mouseover="hover = 0" 
 @mouseleave="hover=active"
 @click="active = 0" 
>Home </RouterLink>
<RouterLink to="/music"  class="nav_music" 
   @mouseover="hover = 1" 
 @mouseleave="hover=active"
 @click="active = 1"  >Music </RouterLink>
<RouterLink to="/view"   class="nav_view" 
  @mouseover="hover = 2" 
  @mouseleave="hover=active"
  @click="active = 2"
 >View </RouterLink>
<RouterLink to="/weather"class="nav_weather"  
 @mouseover="hover = 3" 
 @mouseleave="hover=active"
  @click="active = 3"
  >Weather </RouterLink>
<RouterLink to="/word"   class="nav_word" 
 @mouseover="hover = 4" 
 @mouseleave="hover=active"
  @click="active = 4"
>Word </RouterLink>
<div class="animation"
:style="{left: hover * (100+30) + 'px'}"></div>
</div>

 </div>
<!-- 展示区域 -->
 <div class="dispaly">
  <RouterView></RouterView>
 </div>
 <!-- 页脚 -->
  <div class="footer"></div>
  </div>

</template>


<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 白天 */
:root {
  --bg-shadow:rgb(80, 140, 144);
  --bg-page: #edd1d1;
  
  --bg-nav: #bde3f6;
  
  --bg-content: #7593b1;
 
  --text-color: #2d3748;
 
  --nav-text: #2d3748;
 
  --hover-color: #d2e82f;
  --slide-bg: rgb(147, 213, 224);
  --toggle-bg: #ccf2fb;
}

/* 黑夜 */
.dark {
 
  --bg-page: #111827;
  --bg-nav: #1f2937;
  --bg-content: #1f2937;
  --text-color: #f3f4f6;
  --nav-text: #f3f4f6;
  --hover-color: #60a5fa;
  --toggle-bg: #3b82f6;
  --slide-bg: #60a5fa;
}

.layout{
 background: var(--bg-page);
  min-height: 100vh;

}
h1{
  margin: 0;
  font-size: inherit;
  font-weight: normal;
}

.nav {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 60px;
  background-color: var(--bg-nav);
 
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  /* border-radius: 10px */
z-index: 99;

}
.animation{
  position: absolute;
  top: 50%;
transform: translateY(-50%);
  z-index: 98;
transition: left 0.4s ease;
height: 100%;
background-color:var(--slide-bg);
border-radius: 10px;
box-shadow: 3px 3px 3px var(--bg-shadow);
width: 100px;
}

/* 导航动画 */


.nav a{
z-index: 99;
  text-decoration: none;
}
.nav .pp{

  /* position: fixed; */
line-height: 60px;
  left: 0px;
  color: var(--nav-text);
  height: 60px;
  font-size: 30px;
}


.nav_head{
position: relative;
line-height: 60px;
margin-left: 70px;
right: 30px;
font-size: 22px;
display: flex;
/* background-color: rgb(64, 64, 130); */
height: 60px;
align-items: center;
gap: 30px;
/* box-shadow: 2px 2px 2px  black */
}

.nav_head a{

width: 100px;
/* background-color:rgb(170, 170, 232) ; */
color: var(--nav-text);
border-radius: 15px;



}
.nav_head a:hover{

color: var(--hover-color);
 

}
.dispaly {
 
  width: 100vw;        
  height: calc(100vh - 60px); 
  position: absolute;
  top: 60px;  
  left: 0;
  background:var(--toggle-bg);
  overflow: auto;

}

.toggle-btn {
  width: 50px;      
  height: 24px;      
  background: #d8bf8f;  
  border-radius: 12px;
  position: relative;
  cursor: pointer;
  overflow: hidden;

}


.toggle-btn .circle {
  width: 22px; 
  height: 22px;
background-color:transparent;
  border-radius: 50%;

 
position: absolute;
  top: 1px;
  left: 0px;

   display: flex;
  align-items: center;
  justify-content: center;
   
  transition: 0.3s ease;
}

/* 黑夜模式 */
.dark .nav {
  background:var(--bg-nav); 
  color: var(--text-color);
}
.dark .nav a {
  color: var(--nav-text);
}
.dark .nav a:hover {
  color: rgb(213, 173, 14);
}
.dark .dispaly {
  background: var(--bg-content) ; 
  color: var(--text-color);
}

.dark .circle {
transform: translateX(27px)

}

.dark .pp h1{
  color:var(--nav-text);
}
.dark .toggle-btn {
  background: #141a52;
}


.dark .toggle-btn .circle {
  font-size: 0cm;
  content: "";
}
.dark .toggle-btn .circle::before {
  content: "🌙";
  font-size: 18px;
}
</style>