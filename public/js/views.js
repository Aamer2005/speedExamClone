import { signIn, signUp, onAuthStateChanged } from './auth.js';
import { getAllExams, getExamById } from './exam.js';

// Render home page
export function renderHome(container) {
  container.innerHTML = `
    <div class="navbar">
      <h1>SpeedExam Clone</h1>
      <div>
        <a href="#/login" class="btn btn-primary">Login</a>
      </div>
    </div>
    <div class="hero">
      <h2>Online Exam Platform</h2>
      <p>Create and take exams with ease</p>
    </div>
  `;
}

// Render login page
export function renderLogin(container) {
  container.innerHTML = `
    <div class="navbar">
      <h1>SpeedExam Clone</h1>
    </div>
    <div class="form-container">
      <h2>Login</h2>
      <form id="loginForm">
        <div class="form-group">
          <label for="email">Email</label>
          <input type="email" id="email" required>
        </div>
        <div class="form-group">
          <label for="password">Password</label>
          <input type="password" id="password" required>
        </div>
        <button type="submit" class="btn btn-primary">Login</button>
      </form>
      <p>Don't have an account? <a href="#/signup">Sign up</a></p>
    </div>
  `;

  document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    try {
      await signIn(email, password);
      window.location.hash = '#/dashboard';
    } catch (error) {
      alert(error.message);
    }
  });
}

// Render dashboard
export async function renderDashboard(container) {
  const exams = await getAllExams();
  
  container.innerHTML = `
    <div class="navbar">
      <h1>SpeedExam Clone</h1>
      <div>
        <button id="logoutBtn" class="btn btn-primary">Logout</button>
      </div>
    </div>
    <div class="dashboard">
      <h2>Available Exams</h2>
      <div class="exam-list">
        ${exams.map(exam => `
          <div class="exam-card">
            <h3>${exam.title}</h3>
            <p>${exam.description}</p>
            <button data-exam-id="${exam.id}" class="btn btn-primary start-exam">Start Exam</button>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  document.getElementById('logoutBtn').addEventListener('click', async () => {
    try {
      await signOut();
      window.location.hash = '#/login';
    } catch (error) {
      alert(error.message);
    }
  });

  document.querySelectorAll('.start-exam').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const examId = e.target.getAttribute('data-exam-id');
      window.location.hash = `#/exam?id=${examId}`;
    });
  });
}

// Render exam page
export async function renderExam(container) {
  const examId = new URLSearchParams(window.location.hash.split('?')[1]).get('id');
  const exam = await getExamById(examId);
  
  container.innerHTML = `
    <div class="navbar">
      <h1>${exam.title}</h1>
      <div class="timer">Time left: <span id="time">60:00</span></div>
    </div>
    <div class="exam-container">
      <form id="examForm">
        ${exam.questions.map((q, i) => `
          <div class="question">
            <h3>Question ${i+1}: ${q.text}</h3>
            ${q.options.map((opt, j) => `
              <div class="option">
                <input type="radio" name="q${i}" id="q${i}o${j}" value="${j}">
                <label for="q${i}o${j}">${opt}</label>
              </div>
            `).join('')}
          </div>
        `).join('')}
        <button type="submit" class="btn btn-primary">Submit Exam</button>
      </form>
    </div>
  `;

  // Implement timer functionality
  startTimer(60 * 60); // 60 minutes

  document.getElementById('examForm').addEventListener('submit', (e) => {
    e.preventDefault();
    // Calculate score and save results
    alert('Exam submitted!');
    window.location.hash = '#/dashboard';
  });
}

function startTimer(duration) {
  let timer = duration, minutes, seconds;
  const interval = setInterval(() => {
    minutes = parseInt(timer / 60, 10);
    seconds = parseInt(timer % 60, 10);

    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    document.getElementById('time').textContent = minutes + ":" + seconds;

    if (--timer < 0) {
      clearInterval(interval);
      document.getElementById('examForm').submit();
    }
  }, 1000);
}