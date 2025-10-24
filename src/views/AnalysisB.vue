<script setup>
import { ref, computed } from 'vue'
import axios from 'axios'

const selectedStation = ref(null)
const rawData = ref(null)
const stations = ref([])

// 获取站点列表
axios.get('http://localhost:3000/stations')
  .then(res => stations.value = res.data)

// 处理后的数据
const processedData = computed(() => {
  if (!rawData.value || !selectedStation.value) return []
  
  return rawData.value
    .filter(d => d.StationName === selectedStation.value)
    .map(item => ({
      ...item,
      Time: new Date(item.Time)
    }))
    .sort((a, b) => a.Time - b.Time)
})

// 图表配置
const chartOption = computed(() => ({
  title: { text: 'Cycle Time Trend' },
  tooltip: { trigger: 'axis' },
  xAxis: {
    type: 'time',
    axisLabel: {
      formatter: '{yyyy}-{MM}-{dd} {HH}:{mm}'
    }
  },
  yAxis: {
    type: 'value',
    axisLabel: { formatter: '{value} ms' }
  },
  color: ['#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de'],
  series: ['WaitTime', 'RunningOutTime', 'RunningInTime', 'ProcessingTime', 'JamTime']
    .map((name, index) => ({
      name,
      type: 'line',
      stack: 'total',
      data: processedData.value.map(d => [
        d.Time.getTime(),
        d[name] || 0
      ]),
      areaStyle: {
        opacity: 0.3
      },
      lineStyle: {
        width: 2
      }
    })),
  legend: {
    data: ['WaitTime', 'RunningOutTime', 'RunningInTime', 'ProcessingTime', 'JamTime'],
    bottom: 0
  },
  dataZoom: [{
    type: 'inside',
    start: 0,
    end: 100
  }],
  grid: {
    top: '15%',
    containLabel: true
  }
}))

async function fetchData() {
  try {
    const res = await axios.post('http://localhost:3000/getCycleTime', {
      stationName: selectedStation.value
    })
    
    if (!res.data?.length) {
      console.warn('No data available')
      return
    }
    
    rawData.value = res.data.map(d => ({
      ...d,
      Time: new Date(d.Time)
    }))
  } catch (error) {
    console.error('请求失败:', error)
  }
}
</script>
