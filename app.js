import request from './utils/request.js'

App({
  globalData: {
    userInfo: null,
    userId: '',
    openid: ''
  },

  // 小程序启动 自动微信登录
  onLaunch() {
    this.wxLogin()
  },

  async wxLogin() {
    // 1. 获取微信code
    wx.login({
      success: async (res) => {
        // 2. 这里正式项目换微信接口换取openid，测试先用固定模拟openid
        const loginRes = await request({
          url: '/user/login',
          method: 'POST',
          data: {
            openid: "test001",
            nickName: "登山小王",
            avatarUrl: "https://test.jpg"
          }
        })

        // 保存用户信息到全局
        this.globalData.userInfo = loginRes.data
        this.globalData.userId = loginRes.data._id
        this.globalData.openid = loginRes.data.openid
      }
    })
  }
})