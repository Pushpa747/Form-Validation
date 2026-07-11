const form = document.querySelector('#signupform');
const storageKey = 'signupFormSubmissions';

const fields = {
    username: {
        input: document.querySelector('#username'),
        error: document.querySelector('#usernameError'),
        validate: (value) => {
            return value.trim().length >= 3 ?
                '' : 'Username must be at least 3 characters long';
        }
    },
    email: {
        input: document.querySelector('#email'),
        error: document.querySelector('#emailError'),
        validate: (value) => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(value) ?
                '' : 'Please enter a valid email address';
        }
    },
    password: {
        input: document.querySelector('#password'),
        error: document.querySelector('#passwordError'),
        validate: (value) => {
            const hasLength = value.length >= 6;
            const hasUpper = /[A-Z]/.test(value);
            const hasNumber = /[0-9]/.test(value);
            const hasSpecial = /[^A-Za-z0-9]/.test(value);

            if (!hasLength) return 'Password must be at least 6 characters long';
            if (!hasUpper) return 'Password must include an uppercase letter';
            if (!hasNumber) return 'Password must include a number';
            if (!hasSpecial) return 'Password must include a special character';

            return '';
        }
    },
    confirmPassword: {
        input: document.querySelector('#confirmPassword'),
        error: document.querySelector('#confirmPasswordError'),
        validate: (value) => {
            const passwordValue = fields.password.input.value;
            return value === passwordValue ?
                '' : 'Passwords do not match';
        }
    }
};

function validateField(key) {
    const field = fields[key];
    const errorMessage = field.validate(field.input.value);
    field.error.textContent = errorMessage;
    field.input.classList.remove('valid', 'invalid');
    field.input.classList.add(errorMessage === '' ? 'valid' : 'invalid');
    return errorMessage === '';
}

function getPasswordStrength(password) {
    if (!password) {
        return { label: '', className: '' };
    }

    let score = 0;
    if (password.length >= 6) score += 1;
    if (password.length >= 10) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    if (score <= 1) {
        return { label: 'Very weak password', className: 'strength-very-weak' };
    }
    if (score === 2) {
        return { label: 'Weak password', className: 'strength-weak' };
    }
    if (score === 3) {
        return { label: 'Fair password', className: 'strength-fair' };
    }
    if (score === 4) {
        return { label: 'Good password', className: 'strength-good' };
    }

    return { label: 'Strong password', className: 'strength-strong' };
}

function updatePasswordStrength() {
    const strengthElement = document.querySelector('#passwordStrength');
    const strength = getPasswordStrength(fields.password.input.value);

    strengthElement.textContent = strength.label;
    strengthElement.className = `strength-meter ${strength.className}`;
    updatePasswordChecklist(fields.password.input.value);
}

function updatePasswordChecklist(password) {
    const passes = {
        length: password.length >= 6,
        uppercase: /[A-Z]/.test(password),
        number: /[0-9]/.test(password),
        special: /[^A-Za-z0-9]/.test(password)
    };

    document.getElementById('check-length').classList.toggle('passed', passes.length);
    document.getElementById('check-uppercase').classList.toggle('passed', passes.uppercase);
    document.getElementById('check-number').classList.toggle('passed', passes.number);
    document.getElementById('check-special').classList.toggle('passed', passes.special);
}

function clearPasswordStatus() {
    updatePasswordStrength();
    updatePasswordChecklist('');
}

function saveFormData(data) {
    if (typeof Storage === 'undefined') {
        return false;
    }

    try {
        const stored = JSON.parse(localStorage.getItem(storageKey)) || [];
        stored.push(data);
        localStorage.setItem(storageKey, JSON.stringify(stored));
        return true;
    } catch (error) {
        console.warn('Unable to save form data:', error);
        return false;
    }
}

Object.keys(fields).forEach(key => {
    fields[key].input.addEventListener('input', () => validateField(key));
});

fields.password.input.addEventListener('input', () => {
    updatePasswordStrength();
    if (fields.confirmPassword.input.value) {
        validateField('confirmPassword');
    }
});

updatePasswordChecklist(fields.password.input.value);

document.querySelectorAll('.toggle-password').forEach(button => {
    button.addEventListener('click', () => {
        const targetId = button.dataset.target;
        const input = document.getElementById(targetId);
        if (!input) return;

        const isHidden = input.type === 'password';
        input.type = isHidden ? 'text' : 'password';
        button.textContent = isHidden ? 'Hide' : 'Show';
        button.setAttribute('aria-label', `${isHidden ? 'Hide' : 'Show'} ${targetId.replace(/([A-Z])/g, ' $1').toLowerCase()}`);
    });
});

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const results = Object.keys(fields).map(key => validateField(key));
    const allValid = results.every(result => result);
    const successMessage = document.querySelector('#successMessage');

    if (allValid) {
        const submission = {
            username: fields.username.input.value.trim(),
            email: fields.email.input.value.trim(),
            createdAt: new Date().toISOString()
        };

        const saved = saveFormData(submission);
        successMessage.textContent = saved ?
            'Account created successfully! Data saved locally.' :
            'Account created successfully!';
        successMessage.classList.remove('error');
        successMessage.classList.add('success');

        form.reset();
        Object.values(fields).forEach(field => {
            field.input.classList.remove('valid', 'invalid');
            field.error.textContent = '';
        });
        clearPasswordStatus();

        setTimeout(() => {
            successMessage.classList.remove('success');
            successMessage.textContent = '';
        }, 3000);
    } else {
        successMessage.textContent = 'Please fix the errors above and try again.';
        successMessage.classList.remove('success');
        successMessage.classList.add('error');
    }
});