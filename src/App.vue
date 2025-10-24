<template>
  <div class="app-container">
    <!-- 导航菜单 -->
    <nav class="nav-menu">
      <router-link 
        to="/analysis-a" 
        class="nav-button"
      >
        Analysis A
      </router-link>
      
      <router-link 
        to="/analysis-b" 
        class="nav-button"
      >
        Analysis B
      </router-link>
    </nav>

    <!-- 页面内容 -->
    <router-view />
  </div>
</template>

<style>
.app-container {
  padding: 20px;
}

.nav-menu {
  margin-bottom: 30px;
  display: flex;
  gap: 20px;
}

.nav-button {
  padding: 10px 20px;
  background: #409EFF;
  color: white;
  border-radius: 4px;
  text-decoration: none;
  transition: background 0.3s;
}

.nav-button:hover {
  background: #66b1ff;
}
</style>