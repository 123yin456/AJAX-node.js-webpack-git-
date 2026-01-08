/**
 * 目标1：渲染图书列表
 *  1.1 获取数据
 *  1.2 渲染数据
 */
const creator = '老张'

// 封装-获取并渲染图书列表函数
function getBooksList() {
  // 1.1 获取数据
  axios({
    url: 'http://hmajax.itheima.net/api/books',
    params: { creator }
    //外号:获取对应数据的接口
  }).then(result => {
    const bookList = result.data.data
    // 1.2 渲染数据
    const htmlStr = bookList.map((item, index) => `
      <tr>
        <td>${index + 1}</td>
        <td>${item.bookname}</td>
        <td>${item.author}</td>
        <td>${item.publisher}</td>
        <td data-id="${item.id}">
          <span class="del">删除</span>
          <span class="edit">编辑</span>
        </td>
      </tr>`).join('')
    document.querySelector('.list').innerHTML = htmlStr
  })
}

// 网页加载运行，获取并渲染列表一次
getBooksList()






/* -------------------------------------- */
/**
 * 目标2：新增图书
2.1 新增弹框->显示和隐藏
2.2收集表单数据，并提交到服务器保存
2.3 刷新图书列表
 */
//2.1 创建弹框对象
const addModalDom = document.querySelector('.add-modal')
const addModal = new bootstrap.Modal(addModalDom)
//保存按钮->点击->隐藏弹框
document.querySelector('.add-btn').addEventListener('click', () => {
  //2.2收集表单数据，并提交到服务器保存
  const addForm = document.querySelector('.add-form')
  const bookObj = serialize(addForm, { hash: true, empty: true })
  //console.log(bookObj)
  //提交到服务器
  axios({
    url: 'http://hmajax.itheima.net/api/books',
    method: 'POST',
    data: { ...bookObj, creator }
  }).then(() => {
    getBooksList()   // 刷新列表
    addForm.reset()  // 清空表单
    addModal.hide()  // 关闭弹框
  })
})

/* -------------------------------------- */
/**
 * 目标3：删除图书
 * 3.1 删除元素绑定点击事件->获取图书id
3.2 调用删除接口
3.3刷新图书列表
 */
//3.1删除元素->点击(事件委托)
document.querySelector('.list').addEventListener('click', e => {
  //获取触发事件目标元素
//console.log(e.target)
//判断点击的是删除元素
  if (e.target.classList.contains('del')) {
    // console.log('点击删除元素')
    //获取图书id(自定义属性id) 
    const theId = e.target.closest('td[data-id]').dataset.id
    //3.2 调用删除接口
    axios({
      url: `http://hmajax.itheima.net/api/books/${theId}`,
      method: 'DELETE'
    }).then(() => getBooksList())
    //3.3 刷新图书列表
  }
})

/* -------------------------------------- */
/**
 * 目标4：编辑图书
4.1 编辑弹框->显示和隐藏
4.2 获取当前编辑图书数据->回显到编辑表单中
4.3提交保存修改，并刷新列表
 */
// 4.1 编辑弹框->显示和隐藏
const editDom = document.querySelector('.edit-modal')
const editModal = new bootstrap.Modal(editDom)

// 打开编辑弹框 & 回显数据
//编辑元素->点击->弹框显示
document.querySelector('.list').addEventListener('click', e => {
  // 判断点击的是否为编辑元素
  if (e.target.classList.contains('edit')) {
    //4.2获取当前编辑图书数据->回显到编辑表单中
    const theId = e.target.closest('td[data-id]').dataset.id
    axios({
      url: `http://hmajax.itheima.net/api/books/${theId}`
    }).then(result => {
      const bookObj = result.data.data
      //数据对象，属性名和标签类名一致
      //遍历数据对象，使用属性去获取对应的标签，快速赋值
      Object.keys(bookObj).forEach(key => {
        document.querySelector(`.edit-form .${key}`).value = bookObj[key]
      })
    })
    editModal.show()
  }
})

// 提交修改
    //修改按钮->点击->隐藏弹框
document.querySelector('.edit-btn').addEventListener('click', () => {
  //4.3提交保存修改，并刷新列表
  const editForm = document.querySelector('.edit-form')
  const { id, bookname, author, publisher } = serialize(editForm, { hash: true, empty: true })
  axios({
    url: `http://hmajax.itheima.net/api/books/${id}`,
    method: 'PUT',
    data: { bookname, author, publisher, creator }
  }).then(() => {
    // 修改成功以后，重新获取并刷新列表
    getBooksList()
    //修改成功以后，隐藏弹框
    editModal.hide()
  })
})