<template>
      <div class="profile-container">
          <div class="profile-header">
              <div class="profile-info">
                  <Image class="profile-info-avatar" round fit="cover" src="/avatar.png"></Image>
                  <span class="profile-info-nickname">鱼菜小奕</span>
                  <span class="profile-info-address">
                      <Icon name="location-o" /> {{ip}}
                  </span>
              </div>
          </div>
          <Grid :column-num="4" clickable>
              <GridItem icon="envelop-o" text="我的消息" @click="router.push({ path: '/my/profile1' })"></GridItem>
              <GridItem icon="like-o" text="我的收藏"  @click="router.push({ path: '/my/profile1' })"></GridItem>
              <GridItem icon="clock-o" text="历史记录" @click="router.push({ path: '/my/profile1' })"></GridItem>
              <GridItem v-if="!is_like" icon="good-job-o" text="赞赏我们"  @click="like"></GridItem>
              <GridItem v-if="is_like" icon="good-job" text="赞赏我们"  @click="like"></GridItem>
          </Grid>

          <CellGroup class="action-group">
              <Cell icon="envelop-o" title="意见反馈" is-link @click="router.push({ path: '/my/profile4' })" />
            <Cell is-link icon="info-o" title="检查更新" @click="router.push({ path: '/my/profile5' })"></Cell>

          </CellGroup>
          <CellGroup class="action-group">
            <Cell is-link clickable title="退出登录" title-style="color:red;" @click="onLogout"></Cell>
          </CellGroup>
      </div>
</template>

<script setup>
import {Cell, CellGroup, Grid, GridItem, Icon, Image} from "vant";
import { useRouter } from "vue-router";
import { useUserStore } from "@/stores/user";
import {ref} from "vue";

const userStore = useUserStore();
const router = useRouter();

var is_like = ref(false);
var ip = ref("山东 青岛");

function like() {
  is_like.value = !is_like.value;
}


function onLogout() {
  userStore.LogOut().then(() => {
    router.push({ path: "/login" });
  });
}
</script>

<style lang="scss" scoped>
.profile-container {

    .action-group {
        margin-top: 10px;
    }

    .profile-header {
        &::before {
            content: '';
            backdrop-filter: blur(15px);
            -webkit-backdrop-filter: blur(15px);
            width: 100%;
            height: 220px;
            position: absolute;
            left: 0;
            top: 0;
            z-index: 0;
        }

        width: 375px;
        height: 220px;
        background-image: url("/background.png");
        background-size: cover;

        display:flex;
        justify-content: center;
        align-items: center;

        .profile-info {
            z-index: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: space-around;
            color: #f0f0f0;

            &-avatar {
                border: 3px solid #f0f0f0;
                width: 80px;
                height: 80px;
            }

            &-nickname {
                font-size: 20px;
                margin: 7px;
            }

            &-address {
                font-size: 14px;
                margin: 5px 5px 0 5px;
            }
        }


    }
}
</style>
