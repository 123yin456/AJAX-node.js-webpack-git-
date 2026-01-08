// -------------- 页面切换 --------------
document.querySelectorAll('.sidebar li').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.sidebar li').forEach(i => i.classList.remove('active'));
    document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
    const page = item.dataset.page;
    document.getElementById(page).classList.remove('hidden');
    item.classList.add('active');
  });
});

// -------------- 头像上传 --------------
document.getElementById('changeAvatarBtn').addEventListener('click', () => {
  document.getElementById('avatarInput').click();
});
document.getElementById('avatarInput').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const src = ev.target.result;
    document.getElementById('avatar').src = src;
    localStorage.setItem('avatar', src);
  };
  reader.readAsDataURL(file);
});

// -------------- 载入本地数据 --------------
window.addEventListener('DOMContentLoaded', () => {
  ['avatar', 'email', 'nickname', 'gender', 'bio'].forEach(key => {
    const val = localStorage.getItem(key);
    if (!val) return;
    if (key === 'avatar') document.getElementById('avatar').src = val;
    else if (key === 'gender') document.querySelector(`input[name=gender][value="${val}"]`).checked = true;
    else document.getElementById(key).value = val;
  });
});

// -------------- 保存基本设置 --------------
function saveBasic() {
  const email = document.getElementById('email').value.trim();
  const nickname = document.getElementById('nickname').value.trim();
  const bio = document.getElementById('bio').value.trim();
  const gender = document.querySelector('input[name=gender]:checked')?.value;
  if (!email || !nickname || !gender || !bio) {
    alert('请填写完整信息'); return;
  }
  localStorage.setItem('email', email);
  localStorage.setItem('nickname', nickname);
  localStorage.setItem('gender', gender);
  localStorage.setItem('bio', bio);
  alert('已保存');
}