// This service abstracts database operations
// Currently mocked for development

export const saveResumeScan = async (userId, fileData, score) => {
    console.log(`Saving resume scan for user ${userId}: Score ${score}`);
    return Promise.resolve({ id: "scan_" + Date.now() });
};

export const getUserHistory = async (userId) => {
    return Promise.resolve([]);
};
