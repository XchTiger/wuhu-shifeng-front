import request from '../../utils/request.js'

Page({
  data: {
    userInfo: {},
    myCheckin: []
  },

  onShow() {
    const app = getApp()
    this.setData({ userInfo: app.globalData.userInfo })
    this.getMyCheckin()
  },

  async getMyCheckin() {
    const app = getApp()
    const res = await request({
      url: '/checkin/my',
      data: { userId: app.globalData.userId }
    })
    this.setData({ myCheckin: res.data })
  }
})