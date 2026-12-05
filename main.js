  const stage = document.getElementById("authStage");
    const loginFace = document.getElementById("loginFace");
    const registerFace = document.getElementById("registerFace");
    let isRegister = false;
    let returnOriginTimer;

  // Make the card as tall as the face that is currently showing
  function syncHeight() {
    const face = isRegister ? registerFace : loginFace;
    stage.style.height = face.offsetHeight + "px";
  }
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(syncHeight);
    ro.observe(loginFace);
    ro.observe(registerFace);
  }
  window.addEventListener("resize", syncHeight);
  syncHeight();


    function setAuthFace(showRegister) {
      if (showRegister === isRegister) return;
      isRegister = showRegister;
      syncHeight();
      clearTimeout(returnOriginTimer);

      if (showRegister) {
        stage.classList.remove("is-returning");
        stage.classList.add("is-register");
        loginFace.setAttribute("aria-hidden", "true");
        loginFace.inert = true;
        registerFace.setAttribute("aria-hidden", "false");
        registerFace.inert = false;
        setTimeout(() => document.getElementById("registerName").focus({ preventScroll: true }), 560);
      } else {
        // در برگشت، لبه‌ی مقابل مثل لولا عمل می‌کند
        stage.classList.add("is-returning");
        stage.classList.remove("is-register");
        registerFace.setAttribute("aria-hidden", "true");
        registerFace.inert = true;
        loginFace.setAttribute("aria-hidden", "false");
        loginFace.inert = false;
        returnOriginTimer = setTimeout(() => stage.classList.remove("is-returning"), 1100);
        setTimeout(() => document.getElementById("loginEmail").focus({ preventScroll: true }), 560);
      }
    }

    document.getElementById("toRegister").addEventListener("click", () => setAuthFace(true));
    document.getElementById("toLogin").addEventListener("click", () => setAuthFace(false));

    // نمایش / پنهان کردن رمز عبور
    document.querySelectorAll(".password-toggle").forEach(button => {
      button.addEventListener("click", () => {
        const input = document.getElementById(button.dataset.target);
        const reveal = input.type === "password";
        input.type = reveal ? "text" : "password";
        button.setAttribute("aria-label", reveal ? "پنهان کردن رمز عبور" : "نمایش رمز عبور");
      });
    });

    // فرم ورود (نمایشی)
    document.getElementById("loginForm").addEventListener("submit", event => {
      event.preventDefault();
      document.getElementById("loginMessage").classList.remove("d-none");
    });

    // فرم ثبت‌نام
    const registerForm = document.getElementById("registerForm");
    const registerPassword = document.getElementById("registerPassword");
    const confirmPassword = document.getElementById("confirmPassword");
    const mismatch = document.getElementById("passwordMismatch");

    function checkPasswordMatch() {
      const match = confirmPassword.value === registerPassword.value;
      confirmPassword.setCustomValidity(match ? "" : "رمز عبور و تأیید آن باید یکسان باشند.");
      mismatch.classList.toggle("d-none", match || !confirmPassword.value);
      return match;
    }
    registerPassword.addEventListener("input", checkPasswordMatch);
    confirmPassword.addEventListener("input", checkPasswordMatch);

    registerForm.addEventListener("submit", event => {
      event.preventDefault();
      if (!checkPasswordMatch()) {
        confirmPassword.reportValidity();
        return;
      }
      document.getElementById("registerMessage").classList.remove("d-none");
    });