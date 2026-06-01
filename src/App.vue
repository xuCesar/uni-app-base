<script setup lang="ts">
import { onLaunch, onShow } from '@dcloudio/uni-app'
import { bootstrapApp } from '@/utils/bootstrap'
import { checkForUpdate } from '@/utils/updateManager'

onLaunch(() => {
  bootstrapApp()
})

onShow(() => {
  checkForUpdate()
})
</script>

<style>
page {
  background: #eef2f7;
  color: #111827;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

view,
text,
button,
input,
switch {
  box-sizing: border-box;
}

button::after {
  border: 0;
}
</style>
