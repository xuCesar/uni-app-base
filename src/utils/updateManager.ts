export function checkForUpdate() {
  if (!uni.getUpdateManager)
    return

  const updateManager = uni.getUpdateManager()
  updateManager.onCheckForUpdate(() => {})
  updateManager.onUpdateReady(() => {
    uni.showModal({
      title: '更新提示',
      content: '新版本已准备好，是否重启应用？',
      confirmColor: '#2563eb',
      success: (result) => {
        if (result.confirm)
          updateManager.applyUpdate()
      },
    })
  })
}
