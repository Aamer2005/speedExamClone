import { onAuthStateChanged } from './auth.js';
import { renderHome, renderLogin, renderDashboard, renderExam } from './views.js';

// Initialize the app
function init() {
  setupRouter();
  
  // Check auth state
  onAuthStateChanged((user) => {
    if (user) {
      // User is signed in
      if (window.location.pathname === '/login') {
        window.location.hash = '#/dashboard';
      }
    } else {
      // No user signed in
      if (!['#/login', '#/signup'].includes(window.location.hash)) {
        window.location.hash = '#/login';
      }
    }
  });
}

// Simple hash-based router
function setupRouter() {
  window.addEventListener('hashchange', renderRoute);
  renderRoute();
}

function renderRoute() {
  const app = document.getElementById('app');
  const route = window.location.hash.substr(1) || '/';
  
  switch(route) {
    case '/':
      renderHome(app);
      break;
    case '/login':
      renderLogin(app);
      break;
    case '/dashboard':
      renderDashboard(app);
      break;
    case '/exam':
      renderExam(app);
      break;
    default:
      app.innerHTML = '<h1>404 - Page Not Found</h1>';
  }
}

// Start the app
init();