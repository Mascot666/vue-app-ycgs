<template>
  <el-carousel indicator-position="outside">
      <el-carousel-item>
         <div class="carousel-img-container">
          <img src="./swiper_1.jpg" alt="轮播图描述" class="fill-img">
        </div>
      </el-carousel-item>
    <el-carousel-item >
          <div class="carousel-img-container">
          <img src="./swiper_2.jpg" alt="轮播图描述" class="fill-img">
        </div>
    </el-carousel-item>
    <el-carousel-item >
          <div class="carousel-img-container">
          <img src="./swiper_3.jpg" alt="轮播图描述" class="fill-img">
        </div>
    </el-carousel-item>
    </el-carousel>

  <el-card  style="width: 90% ;margin: 20px auto;" shadow="always">
      <el-descriptions title="新产品发布">
      <el-tag size="small"></el-tag>
        <el-descriptions-item label="">新产品YC-2发布，使用openCV技术智慧识鱼，时刻检测您的“个人生物圈”</el-descriptions-item>
        <el-descriptions-item label="">
      <el-tag size="small">点击购买</el-tag>
    </el-descriptions-item>
  </el-descriptions>
  </el-card>

  <el-card  style="width: 90% ;margin: 20px auto;" shadow="always">
      <el-descriptions title="碳达峰-碳中和">
      <el-tag size="small"></el-tag>
        <el-descriptions-item label="">解决全球变暖，鱼菜共生系统</el-descriptions-item>
        <el-descriptions-item label="">
      <el-tag size="small">了解更多</el-tag>
    </el-descriptions-item>
  </el-descriptions>
  </el-card>

</template>

<script setup>


</script>


<style scoped>


.carousel-img-container {
  width: 100%;
  height: 100%; /* 继承轮播容器高度 */
  overflow: hidden; /* 隐藏超出容器的部分 */
}

.fill-img {
  width: 100%;
  height: 100%;
  object-fit: cover; /* 核心属性：保持比例填满容器，裁剪多余部分 */
  /* 可选值：
     - cover: 填满容器，可能裁剪图片（推荐）
     - fill: 拉伸图片填满容器（可能变形）
     - contain: 保持比例完整显示，可能留空白
  */
}

.el-carousel__item h3 {
  display: flex;
  color: #475669;
  opacity: 0.75;
  line-height: 200px;
  margin: 0;
}

.el-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}

.el-carousel__item:nth-child(2n + 1) {
  background-color: #d3dce6;
}
</style>
