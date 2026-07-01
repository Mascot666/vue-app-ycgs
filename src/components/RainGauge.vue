<template>
    <div ref="gaugeChart" style="width: 360px; height: 267px;"></div>
</template>
<script setup>
import { onMounted, ref } from 'vue';
import * as echarts from 'echarts';

const gaugeChart = ref(null);
const rain = ref(0);

onMounted(() => {
    const chart = echarts.init(gaugeChart.value);
    const option = {
        tooltip: {
            formatter: '{a} <br/>{b} : {c}%'
        },
        series: [
            {
                name: '湿度',
                type: 'gauge',
                min: 0,
                max: 100,
                detail: { formatter: '{value}%' },
                data: [{ value: rain.value, name: '湿度' }],
                axisLine: {
                    lineStyle: {
                        width: 10,
                        color: [
                            [0.1 , 'red'],
                            [0.3, 'orange'],
                            [0.95, 'green'],
                            [1, 'green']
                        ]
                    }
                },
                pointer: {
                    itemStyle: {
                        color: 'auto'
                    }
                },
                title: {
                    offsetCenter: ['0%', '50%'],       // x, y，单位px
                },
                detail: {
                    valueAnimation: true,
                    formatter: '{value}%',
                    offsetCenter: ['0%', '25%'],       // x, y，单位px
                    textStyle: {
                        fontWeight: 'bolder',
                        fontSize: 16,
                        color: 'auto'
                    }
                }
            }
        ]
    };
    chart.setOption(option);
    setInterval(() => {
        rain.value = localStorage.getItem('rain')
        chart.setOption({ series: [{ data: [{ value: rain.value, name: '湿度'}] }] });  // 更新仪表盘数据
    }, 500); // 每2秒更新一次数据
});

</script>
