<template>
<div class="page">

  <!-- 显示卡片 -->
   <div class="card">
    <p  class="word">{{ sen}}</p>
    <p  class="writer">---{{ pepo }}</p>
   </div>
  
   <div class="box" >
<!-- 左下 -->
<button class="sub" @click="flag=true">投稿</button>
<button @click="getRandom">换一个</button>



   </div>
   
<div class="table" v-if="flag">
<div class="form">
  <input v-model="newText" type="text" placeholder="请输入你的句子">
  <input v-model="newFrom" type="text" placeholder="请输入来源/作者">
  <button @click="submit" >提交</button>
  <button @click="flag=false">关闭</button>
</div>
  
</div>
  
</div>


</template>

<script setup>
import { ref, onMounted } from 'vue'


const sen=ref('')
const pepo=ref('')
const flag=ref(false)
const newText = ref('')   
const newFrom = ref('')




const mySentences = [
  { text: '世界上只有一种真正的英雄主义，那就是在认清生活的真相后依然热爱生活。', from: '罗曼·罗兰' },
  { text: '黑夜无论怎样悠长，白昼总会到来。', from: '莎士比亚' },
  { text: '我们走得太快，灵魂都跟不上了。', from: '尼采' },
  { text: '生活不是为了赶路，而是为了感受路。', from: '卢梭' },
  { text: '不乱于心，不困于情，不畏将来，不念过往，如此，安好。', from: '丰子恺' }
]


const localSentences=JSON.parse(localStorage.getItem('mySentences'))||[]

const allSentences=ref([...mySentences,...localSentences])



const getRandom=()=>{
  const i=Math.floor(Math.random()*allSentences.value.length)
  sen.value=allSentences.value[i].text
  pepo.value=allSentences.value[i].from
}

const submit=()=>{
  if(!newText.value)
{
  alert('请输入具体内容')
  return
}

const newOne={
  text:newText.value,
  from:newFrom.value||'佚名'
}

let local=JSON.parse(localStorage.getItem('mySentences'))||[]

local.push(newOne)
localStorage.setItem('mySentences',JSON.stringify(local))

alert('投稿成功！')
newText.value=''
newFrom.value = ''
  flag.value = false

  allSentences.value.push(newOne)
}
onMounted(() => {
  getRandom()
})
</script>

<style scoped>
.page {
  min-height: 90vh; 
  display: flex; 
  flex-direction: column; 
  align-items: center; 
  justify-content: center; 
    
}

.dark .card{
 border-bottom: 4px solid rgb(80, 75, 236);
  border-right: 4px solid rgb(81, 75, 221);
  background-color: rgb(86, 86, 196);
}
.card{
  /* display: flex;
  flex-direction: column;
  gap: 30px; */
  transition: all 0.3s ease;
  position: relative;
  padding: 90px;
  border-radius: 20px;
  text-align: center;
  background-color: rgb(136, 229, 230);
  width: 600px;
  margin:0 0 30px 0;
  height: 400px;
  border-radius: 10px;
  border-bottom: 4px solid rgb(27, 182, 206);
  border-right: 4px solid rgb(24, 230, 230);
/* box-shadow: 2px 2px 2px rgb(93, 98, 98); */
}


.card:hover{
  
transform: translateY(-3px);
  box-shadow: 2px 2px 2px rgb(56, 52, 52);
}
.word{

 /* position: absolute;
 top: 30px; */

 margin: 40px 20px;
font-size: 20px;
  /* background-color: #fff; */
  max-width: 400px;
  /* 换行 */
    width: 100%; 
    word-wrap: break-word; 
     overflow-wrap: break-word; 
     color: black;
     font-family: 'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;
}

.dark .word{
   color: #ddd;
}
.writer{
  /* background-color: wheat; */
position: absolute;
bottom: 80px;
right: 90px;
}

.box{
  display: flex;
  gap: 300px;
  /* justify-content: space-evenly; */
}

button{
  font-style: italic;
  font-size: 15px;
  padding: 22px 45px;
  cursor: pointer;
  border-radius: 15px;
border:none ;
  background-color: rgb(168, 221, 244);
  border-left: 4px solid rgb(23, 207, 220);
transition: all 0.3s ease;
}


.dark button{
 /* border-bottom: 4px solid rgb(80, 75, 236); */
  /* border-right: 4px solid rgb(81, 75, 221); */
  background-color: rgb(113, 113, 232);
}
button:hover{

transform: translateY(-3px);
  box-shadow: 2px 2px 2px rgb(56, 52, 52);
}



/* 黑色笼罩 */
.table{
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}
.form {
  background: white;
  padding: 30px;
  border-radius: 15px;
  display: flex;
  flex-direction: column;
  gap: 15px;
}
input {
  padding: 10px;
  width: 300px;
  border: 1px solid #ddd;
  border-radius: 5px;
}
</style>