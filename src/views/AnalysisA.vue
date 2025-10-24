<template>
  <div class="analysis-container">
    <el-form :inline="true">
      <el-form-item label="Material Number">
        <el-select v-model="selectedMaterial">
          <el-option 
            v-for="item in materialNumbers" 
            :key="item" 
            :value="item"
          />
        </el-select>
      </el-form-item>
      
      <el-form-item label="Time Range">
        <el-date-picker
          v-model="timeRange"
          type="datetimerange"
          value-format="YYYY-MM-DDTHH:mm:ss"
        />
      </el-form-item>

      <el-button type="primary" @click="fetchData">Search</el-button>
    </el-form>

    <v-chart 
      v-if="chartData" 
      :option="chartOption" 
      style="height: 600px;"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import axios from 'axios'

const selectedMaterial = ref(null)
const timeRange = ref([])
const rawData = ref(null)

// 获取物料号列表
const materialNumbers = ref([])
axios.get('http://localhost:3000/materialNumbers')
  .then(res => materialNumbers.value = res.data)

// 数据处理
const chartData = computed(() => {
  if (!rawData.value) return null
  
  return rawData.value.reduce((acc, item) => {
    const station = item.StationName
    if (!acc[station]) {
      acc[station] = {
        WaitTime: 0,
        RunningOutTime: 0,
        RunningInTime: 0,
        ProcessingTime: 0,
        JamTime: 0
      }
    }
    Object.keys(acc[station]).forEach(key => {
      acc[station][key] += item[key]
    })
    return acc
  }, {})
})

// 图表配置
const chartOption = computed(() => ({
  title: { text: 'Station Cycle Time Analysis' },
  tooltip: { trigger: 'axis' },
  xAxis: { 
    type: 'category',
    data: Object.keys(chartData.value || {})
  },
  yAxis: { type: 'value' },
  series: ['WaitTime', 'RunningOutTime', 'RunningInTime', 'ProcessingTime', 'JamTime']
    .map(name => ({
      name,
      type: 'bar',
      stack: 'total',
      data: Object.values(chartData.value || {}).map(d => d[name])
    }))
}))

async function fetchData() {
  const params = {
    materialNumber: selectedMaterial.value,
    startTime: timeRange.value[0],
    endTime: timeRange.value[1]
  }
  
  const res = await axios.post('http://localhost:3000/getCycleTime', params)
  rawData.value = res.data
}
</script>