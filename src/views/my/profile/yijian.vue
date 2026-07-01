<template>
  <CellGroup class="action-group">
    <Cell icon="home-o" title="返回" to="/my" />
  </CellGroup>
  <div class="profile-container">
    <div class="profile-header">
      <div class="empty-state-container">
        <div class="empty-state-card">
          <h3 class="empty-state-title">意见反馈</h3>
          <input type="text" class="empty-state-message" required placeholder="请输入您的意见或建议" v-model = "txt" />
          <h3 class="empty-state-title" v-if="is_post">提交成功</h3>
          <h3 class="empty-state-title" v-if="is_empty">请输入内容</h3>
        </div>
      </div>
      <div class="empty-state-container">
        <button class="empty-state-button" @click = "post">提交</button>
        </div>
    </div>
  </div>
</template>

<script setup name="Profile">
import {Cell, CellGroup} from "vant";
import {reactive, ref} from "vue";

var is_post = ref(false)
var is_empty = ref(false)
var txt = ref("")

function post(){
  if (txt.value === ""){
    is_post.value = false
    is_empty.value = true
  }
  else {
    is_post.value = true
    is_empty.value = false
    txt.value = ""
  }
}

</script>

<style lang="scss" scoped>

    .empty-state-container {
      padding: 20px;
      display: flex;
      justify-content: center;

      .empty-state-card {
        background-color: white;
        border-radius: 16px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        padding: 40px 20px;
        width: 100%;
        max-width: 400px;
        text-align: center;

        .empty-state-icon {
          margin-bottom: 20px;
        }

        .empty-state-title {
          font-size: 20px;
          font-weight: 600;
          color: #333;
          margin-bottom: 10px;
        }

        .empty-state-message {
          font-size: 16px;
          color: #666;
          margin-bottom: 20px;
        }

        .empty-state-button {
          background-color: #165DFF;
          color: white;
          border: none;
          border-radius: 8px;
          padding: 12px 24px;
          font-size: 16px;
          cursor: pointer;
          transition: background-color 0.3s;

          &:hover {
            background-color: #0E42B3;
          }
        }
      }
    }
    .empty-state-button
  {
    background-color: #a996f3;
    color: white;
    border: none;
    border-radius: 8px;
    padding: 12px 24px;
    font-size: 16px;
    cursor: pointer;
    transition: background-color 0.3s;

    &:hover {
      background-color: #0E42B3;
    }
  }
    .empty-state-message
  {
    font-size: 20px;
    color: #666;
    margin-bottom: 25px;
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 5px;
  }

</style>
