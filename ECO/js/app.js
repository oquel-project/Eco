// =========================
// Utilidades de almacenamiento
// =========================
const LS = {
  get: (k, d = null) => JSON.parse(localStorage.getItem(k) ?? JSON.stringify(d)),
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
  del: (k) => localStorage.removeItem(k)
};

const USERS = "eco_users";
const CUR = "eco_current";
const ENTRIES = "eco_entries_";
const FORO = "eco_foro";
const FEEDBACK = "eco_feedback_";

function users() { return LS.get(USERS, {}); }
function saveUsers(u) { LS.set(USERS, u); }
function current() { return LS.get(CUR, null); }
function setCurrent(a) { LS.set(CUR, a); }

// =========================
// LOGIN / REGISTRO
// =========================
if (document.getElementById("loginForm")) {
  if (current()) {
    location.href = "index.html";
  }

  let u = users();
  if (Object.keys(u).length === 0) {
    fakeUsers.forEach(user => {
      u[user.alias] = { email: user.email, phone: user.phone, pass: user.pass };
    });
    saveUsers(u);
  }

  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const msgBox = document.getElementById("loginMsg");

  document.getElementById("registerLink").onclick = (e) => {
    e.preventDefault();
    loginForm.style.display = "none";
    registerForm.style.display = "block";
    msgBox.textContent = "";
  };
  document.getElementById("loginLink").onclick = (e) => {
    e.preventDefault();
    registerForm.style.display = "none";
    loginForm.style.display = "block";
    msgBox.textContent = "";
  };

  loginForm.onsubmit = (e) => {
    e.preventDefault();
    const alias = document.getElementById("loginAlias").value.trim();
    const pass = document.getElementById("loginPass").value;
    const u = users();

    if (!u[alias] || u[alias].pass !== pass) {
      msgBox.textContent = "❌ Alias o contraseña incorrectos";
      msgBox.className = "msg error";
      return;
    }

    setCurrent(alias);
    location.href = "index.html";
  };

  registerForm.onsubmit = (e) => {
    e.preventDefault();
    const alias = document.getElementById("regAlias").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const phone = document.getElementById("regPhone").value.trim();
    const pass = document.getElementById("regPass").value;

    const u = users();
    if (u[alias]) {
      msgBox.textContent = "⚠️ Ese alias ya está en uso";
      msgBox.className = "msg error";
      return;
    }
    if (pass.length < 4) {
      msgBox.textContent = "⚠️ La contraseña debe tener al menos 4 caracteres";
      msgBox.className = "msg error";
      return;
    }
    if (email && !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      msgBox.textContent = "⚠️ Email inválido";
      msgBox.className = "msg error";
      return;
    }
    if (phone && !phone.match(/^\+?\d{7,15}$/)) {
      msgBox.textContent = "⚠️ Teléfono inválido";
      msgBox.className = "msg error";
      return;
    }

    u[alias] = { email, phone, pass };
    saveUsers(u);
    setCurrent(alias);

    msgBox.textContent = "✅ Cuenta creada con éxito";
    msgBox.className = "msg success";

    setTimeout(() => location.href = "index.html", 800);
  };

} else {
  const alias = current();
  if (!alias) location.href = "login.html";

  document.getElementById("welcomeMsg").textContent = `Hola, ${alias} 👋`;

  document.getElementById("logoutBtn").onclick = () => {
    if (confirm('¿Seguro que quieres cerrar sesión?')) {
      LS.del(CUR);
      location.href = "login.html";
      showMessage('configMsg', '✅ Sesión cerrada', 2000);
    }
  };

  const sections = document.querySelectorAll(".section");
  document.querySelectorAll(".nav-link").forEach(btn => {
    btn.onclick = (e) => {
      e.preventDefault();
      sections.forEach(s => {
        s.classList.remove("active");
        s.style.opacity = '0';
        setTimeout(() => {
          if (!s.classList.contains("active")) s.style.display = 'none';
        }, 300);
      });
      const target = document.getElementById(btn.dataset.section);
      target.style.display = 'block';
      setTimeout(() => {
        target.style.opacity = '1';
        target.classList.add("active");
      }, 10);
      document.querySelectorAll(".nav-link").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    };
  });

  document.querySelector('.nav-link[data-section="inicio"]').click();
}

// =========================
// MODO OSCURO / CLARO
// =========================
const body = document.body;
const themeBtn = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

if (themeBtn) {
  let theme = localStorage.getItem("eco_theme") || "light";
  setTheme(theme);

  themeBtn.onclick = () => {
    theme = (theme === "light") ? "dark" : "light";
    setTheme(theme);
  };

  function setTheme(t) {
    if (t === "dark") {
      body.classList.add("dark");
      themeIcon.textContent = "☀️";
    } else {
      body.classList.remove("dark");
      themeIcon.textContent = "🌙";
    }
    localStorage.setItem("eco_theme", t);
  }
}

// =========================
// FRASES MOTIVACIONALES
// =========================
let frases = [];
fetch('frases.json')
  .then(response => response.json())
  .then(data => { frases = data.frases; loadFrase('homeFrase'); loadFrase('fraseDisplay'); })
  .catch(() => console.error('Error cargando frases'));

function loadFrase(elementId) {
  const elem = document.getElementById(elementId);
  if (elem && frases.length > 0) {
    const random = frases[Math.floor(Math.random() * frases.length)];
    elem.textContent = random;
  } else if (elem) {
    elem.textContent = "No hay frases disponibles.";
  }
}

document.getElementById('newFraseBtn').onclick = () => loadFrase('fraseDisplay');

// =========================
// ENTRADAS (DIARIO)
// =========================
function loadEntries() {
  let entries = LS.get(ENTRIES + current(), []);
  if (entries.length === 0) {
    entries = fakeEntries;
    LS.set(ENTRIES + current(), entries);
  }
  const list = document.getElementById('misEntradas');
  list.innerHTML = '';
  entries.sort((a, b) => new Date(b.date) - new Date(a.date)).forEach((entry, index) => {
    const li = document.createElement('li');
    li.innerHTML = `${entry.text} (${entry.date}) ${entry.shared ? ' (Compartido)' : ''}`;
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '🗑️';
    deleteBtn.className = 'btn small';
    deleteBtn.onclick = () => {
      if (confirm('¿Seguro que quieres borrar esta entrada?')) {
        entries.splice(index, 1);
        LS.set(ENTRIES + current(), entries);
        loadEntries();
        showMessage('diaryMsg', '✅ Entrada borrada', 2000);
      }
    };
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
  updateStreak();
}

document.getElementById('saveEntryBtn').onclick = () => {
  const text = document.getElementById('entradaTextarea').value.trim();
  const shared = document.getElementById('shareCheck').checked;
  if (text) {
    const entries = LS.get(ENTRIES + current(), []);
    const newEntry = { text, shared, date: new Date().toLocaleDateString() };
    entries.unshift(newEntry); // Añadir al inicio
    LS.set(ENTRIES + current(), entries);
    document.getElementById('entradaTextarea').value = '';
    document.getElementById('shareCheck').checked = false;
    loadEntries();
    showMessage('diaryMsg', '✅ Entrada escrita', 2000);
    if (shared) {
      const posts = LS.get(FORO, []);
      posts.unshift({ user: current(), message: text, date: newEntry.date, comments: [] }); // Añadir al inicio
      LS.set(FORO, posts);
      loadForo();
      updateStats();
      showMessage('foroMsg', '✅ Foro compartido', 2000);
    }
  }
};

document.getElementById('shareCheck').addEventListener('change', function() {
  if (!this.checked) {
    showMessage('foroMsg', '⚠️ No se compartirá en el foro', 2000);
  }
});

// Progreso (racha)
function updateStreak() {
  const entries = LS.get(ENTRIES + current(), []);
  let streak = 0;
  if (entries.length > 0) {
    const sortedDates = entries.map(e => new Date(e.date)).sort((a, b) => b - a);
    let prevDate = new Date();
    for (let date of sortedDates) {
      const diffDays = Math.floor((prevDate - date) / (86400000));
      if (diffDays > 1) break;
      streak++;
      prevDate = date;
    }
  }
  document.getElementById('welcomeMsg').textContent = `Hola, ${current()} 👋 (Racha: ${streak} días)`;
}

// Foro
function loadForo() {
  let posts = LS.get(FORO, []);
  if (posts.length === 0) {
    posts = fakePosts;
    LS.set(FORO, posts);
  }
  const list = document.getElementById('foroLista');
  list.innerHTML = '';
  posts.sort((a, b) => new Date(b.date) - new Date(a.date)).forEach((post, index) => {
    const li = document.createElement('li');
    li.classList.add('foro-post');
    li.innerHTML = `<strong class="post-user">${post.user}</strong>: <p class="post-message">${post.message}</p>`;
    const commentsList = document.createElement('ul');
    commentsList.classList.add('comments');
    if (post.comments.length > 0) {
      post.comments.forEach(comment => {
        const commentLi = document.createElement('li');
        const [text, date] = comment.split(' (');
        commentLi.innerHTML = text + '<span class="comment-date"> (' + date;
        commentsList.appendChild(commentLi);
      });
    }
    li.appendChild(commentsList);
    const commentInput = document.createElement('input');
    commentInput.placeholder = "Añadir comentario...";
    const commentBtn = document.createElement('button');
    commentBtn.textContent = "Comentar";
    commentBtn.className = 'btn small';
    commentBtn.onclick = () => {
      const text = commentInput.value.trim();
      if (text) {
        post.comments.push(`${current()}: ${text} (${new Date().toLocaleString()})`);
        LS.set(FORO, posts);
        loadForo();
        showMessage('foroMsg', '✅ Has comentado', 2000);
      }
    };
    li.appendChild(commentInput);
    li.appendChild(commentBtn);
    list.appendChild(li);
  });
}
loadForo();

// Estadísticas
function updateStats() {
  const totalUsers = Object.keys(users()).length;
  const totalPosts = LS.get(FORO, []).length;
  document.getElementById('stats').textContent = `Usuarios activos: ${totalUsers} | Posts en foro: ${totalPosts}`;
}
updateStats();

// Perfil
function loadProfile() {
  const user = users()[current()];
  const entriesCount = LS.get(ENTRIES + current(), []).length;
  document.getElementById('profileInfo').innerHTML = `Alias: ${current()}<br>Email: ${user.email || 'No especificado'}<br>Teléfono: ${user.phone || 'No especificado'}<br>Entradas: ${entriesCount}`;
  document.getElementById('editAlias').value = current();
  document.getElementById('editEmail').value = user.email || '';
  document.getElementById('editPhone').value = user.phone || '';
}
loadProfile();

document.getElementById('editProfileForm').onsubmit = (e) => {
  e.preventDefault();
  const newAlias = document.getElementById('editAlias').value.trim();
  const newEmail = document.getElementById('editEmail').value.trim();
  const newPhone = document.getElementById('editPhone').value.trim();
  const u = users();
  if (newAlias !== current() && u[newAlias]) {
    showMessage('profileMsg', '⚠️ Alias en uso', 2000);
    return;
  }
  if (newEmail && !newEmail.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
    showMessage('profileMsg', '⚠️ Email inválido', 2000);
    return;
  }
  if (newPhone && !newPhone.match(/^\+?\d{7,15}$/)) {
    showMessage('profileMsg', '⚠️ Teléfono inválido', 2000);
    return;
  }
  u[newAlias] = { email: newEmail, phone: newPhone, pass: u[current()].pass };
  if (newAlias !== current()) delete u[current()];
  saveUsers(u);
  setCurrent(newAlias);
  loadProfile();
  showMessage('profileMsg', '✅ Cambios de perfil guardado', 2000);
};

// Contactos de Apoyo
function loadHelp() {
  const list = document.getElementById('helpList');
  list.innerHTML = '';
  fakeHelp.forEach(h => {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${h.name}</strong>: `;
    if (h.url) {
      const link = document.createElement('a');
      link.href = h.url;
      link.textContent = h.url;
      link.target = "_blank";
      li.appendChild(link);
    } else {
      li.innerHTML += h.phone || 'No disponible';
    }
    li.innerHTML += ` - ${h.desc}`;
    list.appendChild(li);
  });
}
loadHelp();

// Eliminar entradas
document.getElementById('deleteEntriesBtn').onclick = () => {
  if (confirm('¿Seguro que quieres eliminar todas las entradas?')) {
    LS.set(ENTRIES + current(), []);
    loadEntries();
    showMessage('configMsg', '✅ Entradas borradas', 2000);
  }
};

// Eliminar cuenta
document.getElementById('deleteAccountBtn').onclick = () => {
  if (confirm('¿Seguro que quieres eliminar tu cuenta?')) {
    const u = users();
    delete u[current()];
    saveUsers(u);
    LS.del(CUR);
    LS.del(ENTRIES + current());
    location.href = 'login.html';
    showMessage('configMsg', '✅ Cuenta eliminada', 2000);
  }
};

// Botón demo
document.getElementById('demoBtn').onclick = () => {
  const posts = LS.get(FORO, []);
  posts.push({ user: "UsuarioDemo", message: "Post generado para demo.", date: new Date().toLocaleDateString(), comments: [] });
  LS.set(FORO, posts);
  loadForo();
  updateStats();
  showMessage('demoMsg', '✅ Datos demo enviados', 2000);
};

// Feedback
document.getElementById('sendFeedbackBtn').onclick = () => {
  const text = document.getElementById('feedbackTextarea').value.trim();
  if (text) {
    const feedbackKey = FEEDBACK + current();
    const feedback = LS.get(feedbackKey, []);
    feedback.push({ text, date: new Date().toLocaleDateString() });
    LS.set(feedbackKey, feedback);
    document.getElementById('feedbackTextarea').value = '';
    showMessage('feedbackMsg', '✅ Feedback enviado', 2000);
  }
};

// Chat con Amigo
const chatResponses = {
  positive: ["¡Qué bueno saber que te sentiste feliz! 😊", "Me alegra mucho eso, sigue así. ✨", "¡Felicidades por tu día positivo!"],
  negative: ["Lamento que te sientas así, ¿quieres contarme más? 😔", "Eso suena difícil, estoy aquí para apoyarte.", "Tomemos un respiro, ¿qué pasó?"],
  neutral: ["Entiendo, ¿hay algo más que quieras compartir?", "Estoy escuchando, sigue cuando quieras.", "Gracias por contarme, ¿cómo te sientes ahora?"]
};

function loadChat() {
  const messages = document.getElementById('chatMessages');
  messages.innerHTML = '<li class="bot">¡Hola! Soy tu amigo virtual. ¿Qué te pasa hoy?</li>';
}

document.getElementById('sendChatBtn').onclick = () => {
  const input = document.getElementById('chatInput');
  const text = input.value.trim().toLowerCase();
  if (text) {
    const messages = document.getElementById('chatMessages');
    const userLi = document.createElement('li');
    userLi.classList.add('user');
    userLi.textContent = text;
    messages.appendChild(userLi);
    input.value = '';
    messages.scrollTop = messages.scrollHeight;

    let responseCategory = 'neutral';
    if (text.includes('feliz') || text.includes('bien') || text.includes('contento')) responseCategory = 'positive';
    else if (text.includes('mal') || text.includes('triste') || text.includes('difícil')) responseCategory = 'negative';

    const responses = chatResponses[responseCategory];
    setTimeout(() => {
      const botLi = document.createElement('li');
      botLi.classList.add('bot');
      botLi.textContent = responses[Math.floor(Math.random() * responses.length)];
      messages.appendChild(botLi);
      messages.scrollTop = messages.scrollHeight;
      showMessage('chatMsg', '✅ Mensaje enviado', 2000);
    }, 500);
  }
};
loadChat();

// Función para mostrar mensajes neumórficos
function showMessage(elementId, message, duration = 2000) {
  const msg = document.getElementById(elementId);
  msg.textContent = message;
  msg.className = 'msg show';
  setTimeout(() => {
    msg.className = 'msg';
  }, duration);
}