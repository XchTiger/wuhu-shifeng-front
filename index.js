import request from '../../utils/request.js'

Page({
  data: {
    peaks: []
  },

  onShow() {
    this.getPeakList()
  },

  // 获取山峰列表
  async getPeakList() {
    const res = await request({
      url: '/peaks'
    })
    this.setData({ peaks: res.data })
  },

  // 跳转到打卡页
  goCheckin(e) {
    const { id, name } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/checkin/checkin?peakId=${id}&peakName=${name}`
    })
  }
})