function showInfo() {
  console.log("Button clicked");

  const emailInput = document.getElementById('emailInput');
  const email = emailInput.value.trim();

  const regex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  if (email === '') {
    alert('Vui lòng nhập email để tiếp tục!');
    emailInput.focus();
    return;
  }

  if (!regex.test(email)) {
    alert('Email không đúng định dạng. Vui lòng kiểm tra lại!');
    emailInput.focus();
    return;
  }

  // Hiện thông tin cá nhân
  document.getElementById('email-gate').style.display = 'none';
  document.getElementById('personal-info').style.display = 'block';
}