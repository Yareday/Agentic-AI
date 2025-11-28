(function(){
  const form = document.getElementById('authForm');
  const toggleBtn = document.getElementById('toggleBtn');
  const submitBtn = document.getElementById('submitBtn');
  const msg = document.getElementById('msg');
  let mode = 'login';

  function setMsg(text, err){ msg.textContent = text || ''; msg.style.color = err ? '#ffb4b4' : ''; }

  toggleBtn.addEventListener('click', () => {
    if(mode === 'login'){
      mode = 'register';
      submitBtn.textContent = 'Create account';
      toggleBtn.textContent = 'Back to sign in';
    } else {
      mode = 'login';
      submitBtn.textContent = 'Sign in';
      toggleBtn.textContent = 'Create account';
    }
    setMsg('');
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    setMsg('');
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    if(!username || !password){ setMsg('Please enter username and password', true); return; }
    submitBtn.disabled = true;
    try{
      const url = mode === 'login' ? '/api/login' : '/api/register';
      const res = await fetch(url, {
        method: 'POST', headers: {'Content-Type':'application/json'},
        credentials: 'include', body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if(!res.ok) throw new Error(data && data.error ? data.error : 'Request failed');
      setMsg(mode === 'login' ? 'Signed in as ' + data.username : 'Account created — signed in as ' + data.username);
      setTimeout(() => { window.location.href = '../index.html'; }, 800);
    }catch(err){ setMsg(err.message || 'Error', true); }
    submitBtn.disabled = false;
  });
})();
