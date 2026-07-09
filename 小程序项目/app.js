App({
  onLaunch() {
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)

    wx.cloud.init({
      env: 'cloud1-d9gpq51lnc78112f0',
      traceUser: true
    })

    this.checkLoginState()
  },

  checkLoginState() {
    const userInfo = wx.getStorageSync('userInfo')
    if (userInfo && userInfo.userId) {
      this.globalData.userInfo = userInfo
    }
  },

  onError(err) {
    console.error('Global Error:', err)
  },

  globalData: {
    userInfo: null
  }
})
