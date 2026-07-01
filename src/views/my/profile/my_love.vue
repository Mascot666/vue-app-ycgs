<template>
  <CellGroup class="action-group">
    <Cell icon="home-o" title="返回" to="/my" />
  </CellGroup>
  <div class="profile-container">
    <div class="profile-header">
      <div class="empty-state-container">
        <div class="empty-state-card">
          <div class="empty-state-icon">
            <i class="fa fa-inbox text-5xl text-gray-300"></i>
          </div>
          <h3 class="empty-state-title">这里什么都没有</h3>
          <p class="empty-state-message">快去探索吧!</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup name="Profile">
import {Cell, CellGroup} from "vant";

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

</style>
