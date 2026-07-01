<template>
  <CellGroup class="action-group">
    <Cell icon="home-o" title="返回" to="/my" />
  </CellGroup>
  <h1 @click="showConfetti">🎉 Congratulations!</h1>
  <p>您已是最新版本</p>

</template>

<script setup name="yjfk">
import {Cell, CellGroup} from "vant";
import JSConfetti from 'js-confetti'

const confetti = new JSConfetti()

function showConfetti() {
  confetti.addConfetti()
}

showConfetti()

</script>

<style>
h1, p {
  text-align: center;
  cursor: pointer;
  margin-top: 2rem;
  font-size: clamp(1rem, 5vw, 1.5rem);
}

@media (max-width: 600px) {
  h1, p {
    margin-top: 1.5rem;
    font-size: clamp(0.9rem, 4vw, 1.2rem);
  }
}
</style>

