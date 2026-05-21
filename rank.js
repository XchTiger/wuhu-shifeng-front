import request from '../../utils/request.js'

Page({
  data: {
    rankList: []
  },

  onShow() {
    this.getRank()
  },

  async getRank() {
    const res = await request({ url: '/rank/list' })
    this.setData({ rankList: res.data })
  }
})