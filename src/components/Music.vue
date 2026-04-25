<template>
<div class="music" :style="bgStyle">

  <div class="main">
    <!-- 左侧封面 -->
     <div class="left">
      <img :src="currenSong.cover" alt=""
      
      :class="{rotate:isPlay}">

     </div>

     <!-- 右侧歌曲 -->
      <div class="right">
        <div class="song">
          <h2>{{ currenSong.name }}</h2>
          <p>{{ currenSong.singer }}</p>
        </div>
        <div class="liric">
          <p>纯音乐，尽情享受</p>
        </div>
      </div>

  </div>

  <!-- 底部 -->
   <div class="bottom">
    <!-- 进度条 -->
    <input type="range" class="progress-bar"
    :value="progress"
    @input="changeProgress"
    >

    <!-- 按钮 -->
     <div class="btn">
      <button @click="preS">上一首</button>
      <button class="start" @click="togglePlay"> {{ isPlay?'暂停':'播放' }}</button>
      <button @click="nextS">下一首</button>
     </div>

   <!-- 时间线 -->
    <div class="time">
      <span>{{formatTime(currenTime)}}/{{ formatTime(allSong) }}</span>
      <!-- 音量 -->
       <!-- <input type="range" class="volume-bar"> -->
    </div>
   </div>
   <!-- 动态绑定歌元，用于切换 -->
   <audio ref="audioRef" :src="currenSong.url"
   @timeupdate="updateTime"
   @loadedmetadata="getDuration"/>
</div> 

</template>  

<script setup lang="ts">
import { ref,watch } from 'vue';




const songList = ref([
  {
    name: "浪漫主义",
    singer: "弗朗西斯科·阿尔韦亚尔",
    cover: "/img/music-img/p1.jpg",
    url: "/music/s1.mp3"  
  },
  {
    name: "美丽的梦",
    singer: "迭戈·纳瓦",
    cover: "/img/music-img/p2.jpg",
    url: "/music/s2.mp3"  
  },
  {
    name: "J.B.R&B",
    singer: "阿鲁洛",
  cover: "/img/music-img/p3.jpg",
    url: "/music/s3.mp3"  
  },
  {
    name: "爱是永恒的",
    singer: "阿贾伊·斯特利诺",
    cover: "/img/music-img/p4.jpg",
    url: "/music/s4.mp3"  
  },
  {
    name: "真爱",
    singer: "阿贾伊·斯特利诺",
    cover: "/img/music-img/p5.jpg",
    url: "/music/s5.mp3"  
  }
])



const currentIndex=ref(0)
const currenSong=ref(songList.value[0])
const bgStyle=ref('')
const audioRef=ref<HTMLAudioElement|null>(null)
const isPlay=ref(false)

// 播放时间s
const currenTime=ref(0);
// 歌曲总时长s

const allSong=ref(0);
// 进度条
const progress=ref(0); 


// 进度条
const updateTime=()=>{
  if(!audioRef.value) return
  currenTime.value=audioRef.value.currentTime
    if (audioRef.value.duration) {
    progress.value = (currenTime.value / audioRef.value.duration) * 100
  }
}
// 获取总时长
const getDuration=()=>{
  if(!audioRef.value) return
  allSong.value=audioRef.value.duration
}

//格式化
const formatTime=(seconds:number)=>{
  if(isNaN(seconds)||seconds===0) return "00:00"
const min=Math.floor(seconds/60).toString().padStart(2,'0')
 const sec=Math.floor(seconds%60).toString().padStart(2,'0')
return `${min}:${sec}`
}


// 拖动进度
const changeProgress=(e:Event)=>{
const target=e.target as HTMLInputElement

const value=Number(target.value)
if(!audioRef.value||!allSong.value)return
audioRef.value.currentTime=(value/100)*allSong.value

}
const togglePlay=()=>{
if(!audioRef.value) return
 if (isPlay.value) {
    audioRef.value.pause() //音频特有
  } else {
    audioRef.value.play() 
  }
isPlay.value=!isPlay.value
}

const colorList = [
  'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
  'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)',
  'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
  'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
  'linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)',
  'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
  'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
  'linear-gradient(135deg, #cfd9df 0%, #e2ebf0 100%)'
]

const setRandombg=()=>{
  const randomIndex=Math.floor(Math.random()*colorList.length)

  bgStyle.value=`background:${colorList[randomIndex]}`
}

setRandombg()


const preS=()=>{
  if (currentIndex.value === 0) {
    currentIndex.value = songList.value.length - 1
  } else {
    currentIndex.value--
  }

 
currenSong.value=songList.value[currentIndex.value]
 if (audioRef.value) {
    audioRef.value.src = currenSong.value.url
  }
setRandombg()
currenTime.value=0
progress.value=0

// togglePlay()
}


const nextS=()=>{
if (currentIndex.value === 4) {
    currentIndex.value = 0
  } else {
    currentIndex.value++
  }
currenSong.value=songList.value[currentIndex.value]

if(audioRef.value){
  audioRef.value.src=currenSong.value.url}
setRandombg()
currenTime.value=0
progress.value=0
}

watch(currenSong, () => {
  if (!audioRef.value) return
  audioRef.value.load()

  setTimeout(() => {
    if (isPlay.value) {
      audioRef.value!.play().catch(err => console.log('播放失败', err))
    } else {
      audioRef.value!.pause()
    }
  }, 50)

}
)


</script>

<style scoped>

.music{
  width: 100vw;
  height: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;
  transition: background 0.5s ease;
}

.main{
  width: 100%;
  height: calc(100vh - 120px);
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 400px; 
}
/* 封面 */
@keyframes rotate {
   0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
.left{
  display: flex;
}
.left img{
  width: 320px;
  height: 320px;
  object-fit: cover;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
  transition: transform 20s cubic-bezier(0.34, 0, 0.2, 1);

  transform: rotate(0deg);
}
.left img.rotate {
  animation: rotate 20s linear infinite;
  transition: none;
}
/* .left img.pause{
  animation-play-state: paused;
  transform: rotate(0deg);
  transition: transform 2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
} */

.right{
  display: flex;
  flex-direction: column;
  gap: 60px;
  color: #fff;
}
.song h2{
  font-size: 36px;
  margin: 0 0 8px 0;
}
.song p{
  font-size: 20px;
  margin: 0;
  opacity: 0.9;
}
.liric p{
  font-size: 28px;
  opacity: 0.85;
}


.bottom{
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100vw;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 80px;
  box-sizing: border-box;
  background: rgba(188, 177, 177, 0.3);
  backdrop-filter: blur(10px);
  box-shadow: 0 2px 10px var(--toggle-bg);
}
.progress-bar {
  flex: 1;
  margin: 0 40px;
  cursor: pointer;
  appearance: none;
  background: transparent;
}
/* 进度条轨道 */
.progress-bar::-webkit-slider-runnable-track {
  width: 100%;
  height: 6px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  transition: height 0.2s ease;
}
/* 进度条圆球 */
.progress-bar::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #ffffff;
  margin-top: -5px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  cursor: pointer;
  transition: transform 0.1s cubic-bezier(0.2, 0.9, 0.4, 1.1);
}
/* 悬停放大 */
.progress-bar::-webkit-slider-thumb:hover {
  transform: scale(1.3);
  background: #ffd700;
}

.progress-bar::-webkit-slider-thumb:hover {
  transform: scale(1.2);
}

.btn{
  display: flex;
  gap: 20px;
}
.btn button{
  padding: 10px 20px;
  border: none;
  border-radius: 30px;
  cursor: pointer;
}
.start{
  background: #99cbd3;
  color: #000;
  padding: 10px 30px !important;
}
.time{
  color: #fff;
  margin-left: 30px;
}


.song,
.liric{
  color: black;

}
.song h2{
    margin-bottom: 40px;
}


</style>