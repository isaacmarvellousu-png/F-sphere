export function renderPasswordResetHTML() {
    const pageMainHTML = `
      <div class="overlay">
      <div class="loading-container">
        <div class="spinner"></div>
        <p>Loading...</p>
      </div>
    </div>
    
    <div class="welcome-container">
      <h2>Reset Your Password</h2>
      <p>Enter your email and we will send you a verification link to reset your password.</p>
    </div>
    
    <div class="success-message">
      <h4>Email sent successfully!</h4>
      <p>If an account exists with this email address, a password reset link has been sent. Please check your inbox and follow the instructions to reset your password.</p>
    </div>
    
    <form method="post">
      <div class="input-group">
        
        <span class="material-symbols-outlined">
          mail
        </span>
        <label for="email" class="sr-only">Email address</label>
        <input type="email" id="email" name="email" placeholder="Enter your email" autocomplete="email" required>
        
      </div>
      
      <button type="submit" class="reset-link-btn">
        <span class="material-symbols-outlined">
          send
        </span>
        Send Reset Link
      </button>
      
    </form>
    
    <div class="separator">
      <span>OR</span>
    </div>
    
    <nav>
      <a href="./signin.html" class="login-link"><strong>Back To Login</strong></a>
    </nav>
    `;

    let main = document.querySelector("main")
    main.innerHTML = pageMainHTML;


    const headerHTML = `
        <div class="logo-container">
      <div class="logo">
        <img src="../images/logo.png" alt="F-Sphere logo" class="logo">
        
      </div>
      
      <h1 class="project-name">F-Sphere</h1>
      
      <span>The Frontend Developers' Space</span>
      
    </div>
    
    <div class="error-card">
      <div class="error-icon">
        !
      </div>
      
      <div class="error-content">
        <h3>Invalid credentials</h3>
        <p>Please check your email and password.</p>
      </div>
      
      <button class="error-close" type="button" aria-label="Close error">
        &times;
      </button>
    </div>
    `;

    let header = document.querySelector("header")
    header.innerHTML = headerHTML;
}