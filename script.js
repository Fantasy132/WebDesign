const form = document.getElementById("registration-form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const isRequiredValid = checkRequired([username, email, password, confirmPassword]);
  let isFormValid = isRequiredValid;

  // 始终检查密码是否匹配，无论其他字段是否有效
  const isPasswordsMatch = checkPasswordsMatch(password, confirmPassword);
  
  if (isRequiredValid) {
    const isUsernameValid = checkLength(username, 3, 15);
    const isEmailValid = checkEmail(email);
    const isPasswordValid = checkLength(password, 6, 25);

    isFormValid = isUsernameValid && isEmailValid && isPasswordValid && isPasswordsMatch;
  } else {
    // 即使必填字段未完成，也要显示密码匹配状态
    isFormValid = isPasswordsMatch;
  }

  // 修改：确保所有四个字段都不为空才能注册成功
  if (isFormValid && username.value && email.value && password.value && confirmPassword.value) {
    alert("Registration successful!");
    form.reset(); 
    // 修改：注册成功后将表单控件恢复为默认状态而不是绿色
    document.querySelectorAll(".form-item").forEach((group) => {
      group.className = "form-item";
    }); 
  }
});

function checkRequired(inputArray) {
  let isValid = true;

  inputArray.forEach((input) => {
    // Password is required
    if (input.value.trim() === "") {
      showError(input, `${formatFieldName(input)} is required`);
      isValid = false;
    } else {
      showSuccess(input);
    }
  });
  return isValid;
}

function checkLength(input, min, max) {
  if (input.value.length < min) {
    showError(input, `${formatFieldName(input)} must be at least ${min} characters.`);
    return false;
  } else if (input.value.length > max) {
    showError(input, `${formatFieldName(input)} must be less than ${max} characters.`);
    return false;
  } else {
    showSuccess(input);
    return true;
  }
}

function checkEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailRegex.test(email.value.trim())) {
    showSuccess(email);
    return true;
  } else {
    showError(email, "Email is not valid");
    return false;
  }
}

function checkPasswordsMatch(input1, input2) {
  if (input1.value !== input2.value) {
    showError(input2, "Passwords do not match");
    return false;
  } else if (input1.value.trim() !== "" && input2.value.trim() !== "") {
    // 添加: 当密码匹配时，确保两个密码字段都显示成功状态
    showSuccess(input1);
    showSuccess(input2);
  }
  return true;
}

// Format field name with proper capitalization
function formatFieldName(input) {
  // input id: username -> Username
  return input.id.charAt(0).toUpperCase() + input.id.slice(1);
}

function showError(input, message) {
  const formGroup = input.parentElement;
  formGroup.className = "form-item error";
  const small = formGroup.querySelector("small");
  small.innerText = message;
}

function showSuccess(input) {
  const formGroup = input.parentElement;
  formGroup.className = "form-item success";
}