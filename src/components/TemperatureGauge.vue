<template>
    <div ref="gaugeChart" style="width: 360px; height: 267px; text-align: center;"></div>
</template>
<script setup>
import { onMounted, ref } from 'vue';
import * as echarts from 'echarts';

const gaugeChart = ref(null);
const temperature = ref(0);

onMounted(() => {
    const chart = echarts.init(gaugeChart.value);
    const option = {
        tooltip: {
            formatter: '{a} <br/>{b} : {c}%'
        },
        series: [
            {
                name: '气温',
                type: 'gauge',
                min: 20,
                max: 40,
                detail: { formatter: '{value}°C' },
                data: [{ value: temperature.value, name: '气温' }],
                axisLine: {
                    lineStyle: {
                        width: 10,
                        color: [
                            [0.2, 'blue'],
                            [0.40, 'green'],
                            [0.65, 'orange'],
                            [1, 'red']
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
                    formatter: '{value}°C',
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
        temperature.value = localStorage.getItem('temperature')
        chart.setOption({ series: [{ data: [{ value: temperature.value, name: '温度'}] }] });  // 更新仪表盘数据
    }, 500); // 每2秒更新一次数据
});

</script>
