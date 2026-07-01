<template>

  <el-affix :offset="50">
        <el-button type="primary">发帖子</el-button>
  </el-affix>
  <el-card style="max-width: 380px ; margin: 10px auto">
      <template #header>
        <div class="card-header">
          <h1>绿色进校园活动</h1>
        </div>
      </template>
      <img src="./f2.jpg" alt="1" height="220" width="320">
      <template #footer>
        <el-descriptions title="">
    <el-descriptions-item label="作者：">管理员6542</el-descriptions-item>
    <el-descriptions-item label="">
      <el-tag size="small">查看主页</el-tag>
      </el-descriptions-item>
      </el-descriptions>
      </template>
    </el-card>

    <el-card style="max-width: 380px ; margin: 10px auto">
      <template #header>
        <div class="card-header">
          <h1>引领绿色低碳生活</h1>
        </div>
      </template>
      <img src="./carbon.png" alt="1" height="420" width="320">
      <template #footer>
        <el-descriptions title="">
          <el-descriptions-item label="作者：">管理员6542</el-descriptions-item>
          <el-descriptions-item label="">
      <el-tag size="small">查看主页</el-tag>
      </el-descriptions-item>
      </el-descriptions>
      </template>
    </el-card>



</template>

<script setup>


</script>

<style>
h1, p {
  text-align: center;
  cursor: pointer;
  margin-top: 0.5rem;
  font-size: clamp(0.5rem, 5vw, 1.5rem);
}

</style>

