<template>
  <!-- 左右横排 -->
  <el-row :gutter="20">
    <!-- 左边轮播 -->
    <el-col :span="16">
      <el-carousel height="500px" v-model="activeIndex">
        <el-carousel-item v-for="item in movieList" :key="item.index">
          <img class="carousel-img" :src="item.address" alt="">
        </el-carousel-item>
      </el-carousel>
    </el-col>

    <!-- 右边目录 -->
    <el-col :span="8">
      <div class="rightbox">
        <div 
          v-for="(item, index) in movieList" 
          :key="item.index" 
          class="movie-thumb"
          @click="activeIndex = index"
        >
          <img 
            :src="item.allAdrees" 
            alt=""
            :class="{ active: activeIndex === index }"
          >
        </div>
      </div>
    </el-col>
  </el-row>

  <!-- 电影介绍 -->
  <div class="intro">
    <!-- 标题 -->
    <h2 class="tt">{{ currentMovie.title }}</h2>

    <div class="content">
      <span>电影简介:</span>
      <p>{{ currentMovie.intro }}</p>
    </div>

    <div class="actor">
      <span>演员表：</span>
      <div class="actor-list">
        <div v-for="(actor, idx) in currentMovie.role" :key="idx" class="actor-item">
          <div class="actor-avatar">
            <img v-if="actor.pic" :src="actor.pic" alt="">
          </div>
          <span class="actor-name">{{ actor.name }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const activeIndex = ref(0)

const movieList = ref([
  {
    index: 1,
    allAdrees: "img/views/寻梦电影.jpg",
    title: '<<寻梦环游记>>',
    address: "img/views/寻梦封面.jpg",
    intro: "一个关于梦想和家庭的感人故事，小男孩米格意外进入亡灵世界，追寻音乐梦想的同时理解了死亡的意义。",
    role: [
      { name: "米格", pic: "img/music-img/view-actor/mico.jpg" },
      { name: "埃克托", pic: "img/music-img/view-actor/埃克托.jpg" },
      { name: "可可", pic: "img/music-img/view-actor/coco.jpg" },
      { name: "梅尔达", pic: "img/music-img/view-actor/梅可.jpg" }
    ]
  },
  {
    index: 2,
    allAdrees: "img/views/lbxx电影.jpg",
    title: '<<风起云涌：大人帝国的反击>>',
    address: "img/views/lbxx封面.jpg",
    intro: "蜡笔小新剧场版经典之作，野原一家和伙伴与怀旧反派展开搞笑又感人的对决。",
    role: [
      { name: "野原新之助", pic: "img/music-img/view-actor/小新.jpg" },
      { name: "野原广志", pic: "img/music-img/view-actor/广志.jpg" },
      { name: "野原美伢", pic: "img/music-img/view-actor/美伢.jpg" },
      { name: "野原向日葵", pic: "img/music-img/view-actor/小葵.jpg" }
    ]
  },
  {
    index: 3,
    allAdrees: "img/views/重返20电影.jpg",
    title: '<<重返20岁>>',
    address: "img/views/重返20封面.jpg",
    intro: "七旬老太太不可思议变回20岁少女，重拾音乐梦想并收获浪漫爱情。",
    role: [
      { name: "20岁孟丽君 (杨子姗饰)", pic: "img/music-img/view-actor/20岁孟.jpg" },
      { name: "70岁孟丽君 (归亚蕾饰)", pic: "img/music-img/view-actor/70岁.jpg" },
      { name: "项前进 (鹿晗饰)", pic: "img/music-img/view-actor/项前进.jpg" },
      { name: "谭子明 (陈柏霖饰)", pic: "img/music-img/view-actor/谭.jpg" }
    ]
  },
  {
    index: 4,
    title: '<<我是大哥大>>',
    allAdrees: "img/views/大哥大电影.jpg",
    address: "img/views/大哥大封面.jpg",
    intro: "热血高校爆笑改编，两个转校生立志成为不良少年，却意外卷入连串荒唐事件。",
    role: [
      { name: "三桥贵志 (贺来贤人饰)", pic: "img/music-img/view-actor/三桥.jpg" },
      { name: "伊藤真司 (伊藤健太郎饰)", pic: "img/music-img/view-actor/伊藤.jpg" },
      { name: "早川京子 (环本乔奈饰)", pic: "img/music-img/view-actor/京子.jpg" },
      { name: "赤坂理子 (清野菜名饰)", pic: "img/music-img/view-actor/理字.jpg" }
    ]
  }
])

// 让简介随 activeIndex 自动更新
const currentMovie = computed(() => movieList.value[activeIndex.value])
</script>

<style scoped>

.el-carousel__item h3 {
  color: #fff;
  line-height: 500px;
  text-align: center;
  margin: 0;
  font-size: 20px;
}

.rightbox {
  height: 500px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  overflow-y: auto;
  padding: 8px;
  border-radius: 15px;
  background-color: rgba(0, 0, 0, 0.2);
}

.movie-thumb {
  width: 100%;
  cursor: pointer;
  transition: all 0.2s ease;
}

.rightbox img {
  width: 100%;
  height: 235px;
  object-fit: cover;
  border-radius: 12px;
  transition: all 0.3s cubic-bezier(0.2, 0.9, 0.4, 1.1);
  display: block;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

/* 激活的图片放大  */
.rightbox img.active {
  transform: scale(1.06);
  box-shadow: 0 8px 20px rgba(64, 158, 255, 0.4), 0 0 0 2px #409eff;
  border-radius: 14px;
  position: relative;
  z-index: 2;
}

/* 轮播大图 */
.carousel-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  border-radius: 20px;
}

/* 底部 */
.intro {
  margin-top: 30px;
  padding: 0 12px;
  color: #fff;
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: flex-start;
  transition: all 0.3s ease;
}

.tt {
  margin: 0;
  font-size: 40px;
  font-weight: 600;
  background:  linear-gradient(191deg, #109da8, #a0c0ff);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  letter-spacing: 1px;
}

.content,
.actor {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 18px;
  color: #f0f0f0;
}

.content span,
.actor span {
line-height: 1.2;
  font-weight: 600;
  font-size: 30px;
  color: #ffd966;
  border-left: 4px solid #409eff;
  padding-left: 12px;
}

.content p {
  margin: 0;
  line-height: 1.6;
  text-indent: 2em;
  font-size: 22px;
  background: rgba(0, 0, 0, 0.3);
  padding: 12px 16px;
  border-radius: 16px;
  backdrop-filter: blur(2px);
}


.actor-list {
  display: flex;
  /* 可换行 */
  flex-wrap: wrap;
  gap: 160px;
  margin-top: 8px;
}

.actor-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 80px;
  margin: 0 auto;
  transition: transform 0.2s;
}

.actor-item:hover {
  transform: translateY(-4px);
}

.actor-avatar {
  width: 160px;
  height: 160px;
  border-radius: 50%;
  overflow: hidden;
  background: #2c3e50;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
  border: 2px solid rgba(64, 158, 255, 0.5);
}

.actor-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}


.actor-name {
  font-size: 13px;
  text-align: center;
  color: #e2e8f0;
  max-width: 200px;
  /* 固定一行 */
  word-break: keep-all;
  background: rgba(0, 0, 0, 0.4);
  padding: 4px 6px;
  border-radius: 20px;
  backdrop-filter: blur(2px);
}

/* 响应式调节 */
@media (max-width: 768px) {
  .rightbox img {
    height: 180px;
  }
  .actor-item {
    width: 65px;
  }
  .actor-avatar {
    width: 55px;
    height: 55px;
  }
  .tt {
    font-size: 22px;
  }
}
</style>