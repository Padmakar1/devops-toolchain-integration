const token = localStorage.getItem('token');

// Utility functions
function get(selector) {
  return document.querySelector(selector);
}

function getAll(selector) {
  return document.querySelectorAll(selector);
}

function on(element, event, listener) {
  if (element) {
    element.addEventListener(event, listener);
  }
}

// Page-specific logic
const page = window.location.pathname;

if (page === '/' || page === '/index.html') {
  // Home page
  const postsContainer = get('#posts');

  async function fetchPosts() {
    const response = await fetch('/api/posts');
    const posts = await response.json();
    renderPosts(posts);
  }

  function renderPosts(posts) {
    postsContainer.innerHTML = '';
    posts.forEach(post => {
      const div = document.createElement('div');
      div.classList.add('post');
      div.innerHTML = `
        <h3>${post.title}</h3>
        <p>${post.content}</p>
        <p><em>by ${post.author.username}</em></p>
      `;
      postsContainer.appendChild(div);
    });
  }

  fetchPosts();
} else if (page === '/login.html') {
  // Login page
  const loginForm = get('#login-form');

  on(loginForm, 'submit', async (e) => {
    e.preventDefault();
    const username = get('#username').value;
    const password = get('#password').value;

    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();
    if (data.token) {
      localStorage.setItem('token', data.token);
      window.location.href = 'dashboard.html';
    } else {
      alert('Invalid credentials');
    }
  });
} else if (page === '/register.html') {
  // Register page
  const registerForm = get('#register-form');

  on(registerForm, 'submit', async (e) => {
    e.preventDefault();
    const username = get('#username').value;
    const password = get('#password').value;

    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();
    if (data.token) {
      localStorage.setItem('token', data.token);
      window.location.href = 'dashboard.html';
    } else {
      alert('User already exists');
    }
  });
} else if (page === '/dashboard.html') {
  // Dashboard page
  if (!token) {
    window.location.href = 'login.html';
  }

  const logoutBtn = get('#logout-btn');
  const createPostForm = get('#create-post-form');
  const userPostsContainer = get('#user-posts');

  on(logoutBtn, 'click', () => {
    localStorage.removeItem('token');
    window.location.href = 'login.html';
  });

  on(createPostForm, 'submit', async (e) => {
    e.preventDefault();
    const title = get('#title').value;
    const content = get('#content').value;

    const response = await fetch('/api/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-auth-token': token,
      },
      body: JSON.stringify({ title, content }),
    });

    const post = await response.json();
    fetchUserPosts();
  });

  async function fetchUserPosts() {
    const response = await fetch('/api/posts');
    const posts = await response.json();
    const decodedToken = jwt_decode(token);
    const userPosts = posts.filter(post => post.author.username === decodedToken.user.username);
    renderUserPosts(userPosts);
  }

  function renderUserPosts(posts) {
    userPostsContainer.innerHTML = '';
    posts.forEach(post => {
      const div = document.createElement('div');
      div.classList.add('post');
      div.innerHTML = `
        <h3>${post.title}</h3>
        <p>${post.content}</p>
        <button class="edit-btn" data-id="${post._id}">Edit</button>
        <button class="delete-btn" data-id="${post._id}">Delete</button>
      `;
      userPostsContainer.appendChild(div);
    });
  }

  fetchUserPosts();
}
