// Login and Register functionality
const loginBtn = document.getElementById('login-btn');
const registerBtn = document.getElementById('register-btn');

loginBtn.addEventListener('click', () => {
  // Add login functionality here
  const username = prompt('Enter your username:');
  const password = prompt('Enter your password:');
  // Add authentication logic here
  console.log('Login button clicked!');
});

registerBtn.addEventListener('click', () => {
  // Add register functionality here
  const username = prompt('Enter your username:');
  const password = prompt('Enter your password:');
  // Add registration logic here
  console.log('Register button clicked!');
});

// Like button functionality
const likeBtns = document.querySelectorAll('.like-btn');
likeBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const likeCount = btn.querySelector('#like-count');
    let count = parseInt(likeCount.textContent);
    count++;
    likeCount.textContent = count;
  });
});

// Comment button functionality
const commentBtns = document.querySelectorAll('.comment-btn');
commentBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const commentSection = btn.parentNode.querySelector('.comment-section');
    commentSection.style.display = 'block';
  });
});

// Comment submit functionality
const commentSubmits = document.querySelectorAll('#comment-submit');
commentSubmits.forEach((btn) => {
  btn.addEventListener('click', () => {
    const commentInput = btn.parentNode.querySelector('#comment-input');
    const commentList = btn.parentNode.querySelector('#comment-list');
    const commentText = commentInput.value;
    const commentLi = document.createElement('li');
    commentLi.textContent = commentText;
    commentList.appendChild(commentLi);
    commentInput.value = '';
  });
});