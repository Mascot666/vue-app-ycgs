<template>
  <CellGroup class="action-group">
     <Cell v-if="!is_linked" title="· 设备连接失败,请检查设备状况!" title-style="color:red;"></Cell>
     <Cell v-if="is_linked&&!is_warn" title="· 设备已连接" title-style="color:green;"></Cell>
      <Cell v-if="is_warn&&is_linked" title="· 请关闭智能启停" title-style="color:orange;"></Cell>
  </CellGroup>
    <div style="text-align: center; max-width: 380px; margin: 0 auto;">
        <el-tabs type="card" class="demo-tabs">
            <el-tab-pane>
                <template #label>
                    <span class="custom-tabs-label">
                        <el-icon>
                            <Filter />
                        </el-icon>
                        <span>温度</span>
                    </span>
                </template>
                <div style="text-align: center;">
                    <TemperatureGauge />
                </div>
            </el-tab-pane>
            <el-tab-pane>
                <template #label>
                    <span class="custom-tabs-label">
                        <el-icon>
                            <Sunny />
                        </el-icon>
                        <span>光照</span>
                    </span>
                </template>
                <LuxGauge />
            </el-tab-pane>
            <el-tab-pane>
                <template #label>
                    <span class="custom-tabs-label">
                        <el-icon>
                            <Pouring />
                        </el-icon>
                        <span>湿度</span>
                    </span>
                </template>
                <RainGauge />
            </el-tab-pane>
            <el-tab-pane>
                <template #label>
                    <span class="custom-tabs-label">
                        <el-icon>
                            <Cloudy />
                        </el-icon>
                        <span>CO2</span>
                    </span>
                </template>
                <CooGauge />
            </el-tab-pane>
        </el-tabs>
    </div>


  <Grid :column-num="2" clickable>
                <GridItem v-if="con_data.pump ==='True'" icon="filter-o" icon-color="#7CFC00" text="水泵:开" @click="pump"></GridItem>
                <GridItem v-if="con_data.pump ==='False'" icon="filter-o" icon-color="#FF2222" text="水泵:关" @click="pump"></GridItem>
                <GridItem v-if="con_data.fan ==='True'" icon="exchange" icon-color="#7CFC00" text="换气:开" @click="fan"></GridItem>
                <GridItem v-if="con_data.fan ==='False'" icon="exchange" icon-color="#FF2222" text="换气:关" @click="fan"></GridItem>
  </Grid>

  <Grid :column-num="2" clickable>
                <GridItem v-if="con_data.led ==='True'" icon="bulb-o" icon-color="#7CFC00" text="补光:开" @click="led"></GridItem>
                <GridItem v-if="con_data.led ==='False'" icon="bulb-o" icon-color="#FF2222" text="补光:关" @click="led"></GridItem>
                <GridItem v-if="is_auto" icon="desktop-o" text="智能启停" icon-color="#7CFC00"  @click="auto"></GridItem>
                <GridItem v-if="!is_auto" icon="edit" text="手动控制" icon-color="#7CFC00" @click="auto"></GridItem>
  </Grid>


</template>

<script setup>
import { Filter, Sunny, Pouring, Cloudy } from "@element-plus/icons-vue";

import axios from "axios";
import TemperatureGauge from '@/components/TemperatureGauge.vue';
import LuxGauge from '@/components/LuxGauge.vue';
import RainGauge from '@/components/RainGauge.vue';
import CooGauge from '@/components/CooGauge.vue';
import {Cell, CellGroup, Grid, GridItem} from "vant";
import {ref,reactive} from "vue";

const is_linked = ref(false);
const con_data =  reactive({"fan":"False","pump":"False","led":"False"});
const is_auto = ref(false);
const is_warn = ref(false);

const get_data = async () => {
    try {
        let res = await axios.get('http://raspi.pony.ink/api');
        localStorage.setItem("temperature", res.data.temperature);
        localStorage.setItem("lux", parseFloat(res.data.lux/1000).toFixed(2));
        localStorage.setItem("rain", res.data.rain);
        localStorage.setItem("CO2", res.data.CO2);
        if (res.data.fan === "True" || res.data.fan === "False") {
          con_data.fan = res.data.fan
        }
        if (res.data.pump === "True" || res.data.pump === "False") {
          con_data.pump = res.data.pump
        }
        if (res.data.led === "True" || res.data.led === "False") {
          con_data.led = res.data.led
        }
        is_linked.value = true;
    } catch (err) {
        localStorage.setItem("temperature",0);
        localStorage.setItem("lux", 0)
        localStorage.setItem("rain",0);
        localStorage.setItem("CO2", 0);
        con_data.led = "False"
        con_data.led = "False"
        con_data.led = "False"
      is_linked.value = false;
    }
    await sleep(2000);
    await get_data();
}

function auto() {
  is_auto.value = !is_auto.value;
  try{
    axios.get('http://raspi.pony.ink/auto?auto=' + is_auto.value);
  }
  catch(err) {
    console.log(err);
  }
  finally {
    if(is_warn.value) {
      is_warn.value = false
    }
  }
}

function fan() {
  if (is_linked.value) {
    if (!is_auto.value) {
      is_warn.value = false
      const json_data = JSON.parse(JSON.stringify(con_data));
      json_data.fan = json_data.fan === "False" ? "True" : "False";
      con_data.fan = json_data.fan
      post_data(json_data);
    } else {
      is_warn.value = true;
    }
  }
}
function pump() {
  if (is_linked.value) {
    if (!is_auto.value) {
      is_warn.value = false
      const json_data = JSON.parse(JSON.stringify(con_data));
      json_data.pump = json_data.pump === "False" ? "True" : "False";
      con_data.pump = json_data.pump
      post_data(json_data);
    } else {
      is_warn.value = true;
    }
  }
}

function led() {
  if (is_linked.value) {
    if (!is_auto.value) {
      is_warn.value = false
      const json_data = JSON.parse(JSON.stringify(con_data));
      json_data.led = json_data.led === "False" ? "True" : "False";
      con_data.led = json_data.led
      post_data(json_data);
    } else {
      is_warn.value = true;
    }
  }
}


function post_data(json_data) {
  if (is_linked) {
    try {
      axios.post('http://raspi.pony.ink/con', json_data);
    } catch (err) {
      console.log(err);
    }
  }
}

const sleep = (time) => {
    return new Promise((resolve) => setTimeout(resolve, time));
};
get_data();

</script>
