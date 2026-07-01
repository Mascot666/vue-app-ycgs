<template>
    <div ref="gaugeChart" style="width: 360px; height: 267px;"></div>
</template>
<script setup>
import { onMounted, ref } from 'vue';
import * as echarts from 'echarts';

const gaugeChart = ref(null);
const CO2 = ref(0);

onMounted(() => {
    const chart = echarts.init(gaugeChart.value);
    const option = {
        tooltip: {
            formatter: '{a} <br/>{b} : {c}%'
        },
        series: [
            {
                name: 'CO2',
                type: 'gauge',
                min: 0,
                max: 1,
                detail: { formatter: '{value}Kppm' },
                data: [{ value: CO2.value, name: 'CO2' }],
                axisLine: {
                    lineStyle: {
                        width: 10,
                        color: [
                            [0.32, 'blue'],
                            [0.50, 'green'],
                            [0.8, 'orange'],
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
                    formatter: '{value}Kppm',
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
        CO2.value = localStorage.getItem('CO2')
        chart.setOption({ series: [{ data: [{ value: CO2.value, name: 'CO2' }] }] });  // 更新仪表盘数据
    }, 500); //
});

</script>
