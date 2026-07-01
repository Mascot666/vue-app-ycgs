<template>
    <div ref="gaugeChart" style="width: 360px; height: 267px;"></div>
</template>
<script setup>
import { onMounted, ref } from 'vue';
import * as echarts from 'echarts';

const gaugeChart = ref(null);
const lux = ref(0);

onMounted(() => {
    const chart = echarts.init(gaugeChart.value);
    const option = {
        tooltip: {
            formatter: '{a} <br/>{b} : {c}%'
        },
        series: [
            {
                name: '光照',
                type: 'gauge',
                min: 0,
                max: 20,
                detail: { formatter: '{value}Klux' },
                data: [{ value: lux.value, name: '光照' }],
                axisLine: {
                    lineStyle: {
                        width: 10,
                        color: [
                            [0.2, 'blue'],
                            [0.6, 'green'],
                            [0.9, 'orange'],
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
                    formatter: '{value}Klux',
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
        lux.value = localStorage.getItem('lux')
        chart.setOption({ series: [{ data: [{ value: lux.value, name: '光照'}] }] });  // 更新仪表盘数据
    }, 500); // 每2秒更新一次数据
});

</script>
