import request from '../../utils/request.js'

Page({
  data: {
    peakId: '',
    peakName: '',
    imgList: [],
    location: ''
  },

  onLoad(options) {
    this.setData({
      peakId: options.peakId,
      peakName: options.peakName
    })
  },

  // 选择图片
  chooseImage() {
    wx.chooseMedia({
      count: 9 - this.data.imgList.length,
      mediaType: ['image'],
      sourceType: ['camera', 'album'],
      success: res => {
        this.setData({
          imgList: [...this.data.imgList, ...res.tempFiles]
        })
      }
    })
  },

  // 获取定位
  getLocation() {
    // 1. 先申请授权
    wx.getSetting({
      success: res => {
        if (!res.authSetting['scope.userLocation']) {
          wx.authorize({
            scope: 'scope.userLocation',
            success: () => {
              this.startGetLocation()
            },
            fail: () => {
              wx.showToast({ title: "请开启定位权限", icon: "none" })
            }
          })
        } else {
          this.startGetLocation()
        }
      }
    })
  },

  // 真正获取位置
  startGetLocation() {
    wx.getLocation({
      type: 'gcj02',
      isHighAccuracy: true,
      success: res => {
        this.setData({
          location: `经度${res.longitude},纬度${res.latitude}`
        })
        wx.showToast({ title: "定位成功" })
      },
      fail: err => {
        console.log("定位失败：", err)
        wx.showToast({ title: "定位失败，请开启手机定位", icon: "none" })
      }
    })
  },

  // 提交打卡（优化提示版）
  async submitCheckin() {
    const app = getApp()
    const { imgList, peakId, peakName, location } = this.data

    if (imgList.length === 0) {
      return wx.showToast({ title: '请上传打卡照片', icon: 'none' })
    }

    try {
      await request({
        url: '/checkin/submit',
        method: 'POST',
        data: {
          userId: app.globalData.userId,
          peakId,
          peakName,
          images: imgList.map(i => i.tempFilePath),
          location: location || '未知定位'
        }
      })
      wx.showToast({ title: '打卡提交成功，等待审核' })
      setTimeout(() => wx.navigateBack(), 1500)
    } catch (err) {
      // 这里会自动显示后台的真实提示：已打卡 / 系统错误
      console.log(err)
    }
  }
})