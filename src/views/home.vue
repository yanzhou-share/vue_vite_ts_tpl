<template>
  <div class="home-container">
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card shadow="hover">
          <template #header>用户总数</template>
          <div class="stat-value">1,234</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <template #header>订单数量</template>
          <div class="stat-value">567</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <template #header>销售总额</template>
          <div class="stat-value">¥89,012</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <template #header>访问量</template>
          <div class="stat-value">9,101</div>
        </el-card>
      </el-col>
    </el-row>

    <el-card class="mt-20" shadow="never">
      <template #header>快捷操作</template>
      <el-space wrap>
        <el-button type="primary">新建订单</el-button>
        <el-button type="success">查看报表</el-button>
        <el-button type="warning">系统设置</el-button>
      </el-space>
    </el-card>
  </div>
</template>

<script setup lang="ts">
defineOptions({ name: 'HomePage' })
</script>

<style scoped lang="scss">
.home-container {
  padding: 0;
}

.stat-value {
  font-size: 32px;
  font-weight: bold;
  color: #409eff;
}

.mt-20 {
  margin-top: 20px;
}
</style>
