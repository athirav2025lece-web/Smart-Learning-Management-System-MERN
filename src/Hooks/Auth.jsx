
export const validateLogin = (email, password) => {
    if (!email || !password) {
        return "Please enter email and password❗";
    }

    return "Login details entered successfully✅";
};

export const validateSignup = (name, email, password, confirmPassword) => {
    if (!name || !email || !password || !confirmPassword) {
        return "Please fill all fields";
    }

    if (password !== confirmPassword) {
        return "Passwords do not match❌";
    }

    return "Signup details entered successfully👍";
};
