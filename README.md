# PocketPal
  pocketpal:多功能网页站，我的前端入门项目

## 项目介绍
这是我学习html css js vue3等技术后，独立完成的第一个完整前端项目。

PocketPal 是一个集成多场景的前端综合网页

## 功能亮点
- 首页Homes：全屏交互，蓝莓跟随鼠标移动，核心信息总览
- 天气预报Weathers：基于免费 Open-Meteo 接口，实时展示天气与未来3天预报
- 音乐播放Music：简约高级的播放器 UI，支持播放/暂停、进度拖拽、封面旋转动画
- 影视推荐Views：个人私藏影单，卡片式布局，点击查看电影详情
- 随机语录墙Words：治愈系随机语录展示

##  技术栈
 核心框架：Vue 3
 路由管理：Vue Router 
 响应式获取：ref 
 状态管理：Pinia
 样式方案：CSS3+CSS2

## 本地运行
页尾： GitHub链接


## 进程：

实现路由：
安装好router,分离五个主组件。

pinia实现日夜翻转：
先定义一个isDark(false白天) （定义isDark,方法toggleTheme更改取反）
写一个开关div（标记）
给大盒子layout绑定，默认是白天 
直接写全局 root back好切换

## 导航栏的切换：
先定义两个hover active两变量，一个悬浮 一个点击
再给五个导航分别绑定三个事件@mouseover,划过来改变序号，使方块移动,@mouseleave,离开时恢复到上一个点击的导航栏，@click，点击正式改变滑块位置。
修改位置则是通过修改animation的style

## home:
蓝莓跟随鼠标移动：
ref的响应式，先分层加入身体和眼球，再ref获取鼠标的xy,获取蓝莓中心点，算坐标差值，不超过最大移动距离6px,直接修改左眼 右眼的xy值增添平滑动画移动

四个卡片的光效动画：
三个盒子，大盒子（显示字体），伪类选择器创造两个 before,after盒子，before实现动效旋转，after遮盖，留出边框即可。用z-indexs实现显示字体


## music:
audioRef.value.paly()播放音乐 自带
audioRef.value.pause()暂停音乐 自带
audioRef.value.load()加载音乐 自带
audioRef.value.currentTime	当前播放到第几秒（进度条核心）
audioRef.value.duration	歌曲总时长（秒）

## 切歌保持上一首状态：
先切换歌曲索引(value)，在更新当前音乐的新地址
清空进度条，清空时间
watch监听 currentsong，先加载音乐，再根据ispaly的状态改变paly,pause，自动跟随

# 进度条跟随：
@timeupdate ->音频播放时自动触发
触发后调用 updateTime
updateTime 计算进度
进度条自动移动
进度条百分比=当前秒数/总秒数*100
timedatTime自动触发调用updateTime函数
先获取当前歌曲的时间和总时间，再计算progress.value,进而用绑定的value值自动移动进度条
跳转进度条，用函数指出目标的value来计算跳转的秒数；



## views
activeIndex：当前选中电影的索引（0开始），控制轮播图显示哪一张。
movieList：数组，存储所有电影的数据（标题、封面、简介、演员列表）。
currentMovie：计算属性，根据activeIndex从movieList中取出当前电影对象，简介和演员表直接绑定它，点击时自动更新。

## 切换效果：
右侧div绑定@click="activeIndex = index"
currentMovie因依赖activeIndex而自动重新计算

右侧当前图片放大：动态绑定:class="{ active: activeIndex === index }"，配合.active

响应式媒体查询
@media 


## weather
用open-meteo的免费接口来做天气预报 经纬度
fetch发送请求 获取三天的天气 配置成一个复杂对象数组



## word
用localstorage来储存投稿内容，这样刷新也不会被丢失。展开运算符...来合并投稿句子和原有句子。
onmounted挂载，一加载就实行 
v-modal双向绑定+localstorage+数组更新



## 修改bug 刷新滑块会会到home:
刷新时变量会重置成 0 → 在页面加载完，根据当前网址，手动把变量改成正确的数字序号，让滑块留在原地.

## 修改weather先蹦出多云图片的问题
因为vue渲染页面速度比接口请求快得多
所以先定义一个isloading来阻止 定义为true
当接口返回时 才定义为false 页面则定义在false时才生效 