// 后端本地地址，换成你家里电脑局域网IP也可以外网访问
// const baseUrl = "http://localhost:3000/api"
const baseUrl = "http://192.168.1.2:3000/api"

// 封装统一请求
function request(options) {
  return new Promise((resolve, reject) => {
    wx.request({
      url: baseUrl + options.url,
      method: options.method || "GET",
      data: options.data || {},
      header: {
        "content-type": "application/json"
      },
      success: (res) => {
        if (res.data.code === 200) {
          resolve(res.data)
        } else {
          wx.showToast({ title: res.data.msg, icon: "none" })
          reject(res.data)
        }
      },
      fail: (err) => {
        wx.showToast({ title: "接口请求失败", icon: "none" })
        reject(err)
      }
    })
  })
}

export default request