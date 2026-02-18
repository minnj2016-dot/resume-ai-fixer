// This service abstracts authentication logic
// Currently mocked for development without Firebase credentials

export const signIn = async () => {
    // Mock successful sign-in
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                uid: "user_12345",
                displayName: "Demo User",
                email: "demo@example.com"
            });
        }, 1000);
    });
};

export const signOut = async () => {
    return Promise.resolve();
};

export const getCurrentUser = () => {
    // Mock current user
    return null;
};
