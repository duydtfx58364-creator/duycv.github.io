console.log('JS FILE RUNNING');

// --- 1. XỬ LÝ XÁC THỰC EMAIL ---
function showInfo() {
  const emailInput = document.getElementById('emailInput');
  const email = emailInput.value.trim();
  const regex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  if (email === '') {
    alert('Vui lòng nhập email để tiếp tục!');
    emailInput.focus();
    return;
  }
  if (!regex.test(email)) {
    alert('Email không đúng định dạng!');
    emailInput.focus();
    return;
  }

  document.getElementById('email-gate').style.display = 'none';
  document.getElementById('personal-info').style.display = 'block';
}

    function toggleMore(button) {
      const section = button.closest('.section');
      const moreContent = section.querySelector('.more-content');
      if (moreContent.style.display === 'none' || moreContent.style.display === '') {
        moreContent.style.display = 'block';
        button.textContent = 'View Less';
      } else {
        moreContent.style.display = 'none';
        button.textContent = 'View More';
      }
    }