const GAS_URL = import.meta.env.VITE_GOOGLE_APP_SCRIPT_URL;

export const fetchQuestions = async (count = 5) => {
    if (!GAS_URL) {
        console.warn("GAS_URL not set, returning mock data");
        return mockQuestions(count);
    }

    try {
        // GAS Web App usually needs CORS handling. 
        // doGet returns JSON. content-type mostly needs follow redirects.
        // However, fetch with 'cors' mode often fails with GAS redirects.
        // Standard hack: use 'no-cors' -> but then we can't read body.
        // Correct way: GAS should serve correct CORS headers or use a proxy.
        // OR: use 'redirect: follow'.

        // NOTE: Vite dev server proxy is best for avoiding CORS during dev,
        // but for production (static site), we rely on GAS returning Access-Control-Allow-Origin.
        // ContentService.setMimeType(JSON) usually handles it if deployed correctly as Web App.
        // Let's try basic fetch.

        const response = await fetch(`${GAS_URL}?count=${count}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'text/plain;charset=utf-8',
            }
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        return await response.json();
    } catch (error) {
        console.error("Failed to fetch questions:", error);
        // Fallback to mock for testing if API fails or not set
        return mockQuestions(count);
    }
};

export const submitResult = async (data) => {
    // data: { id, answers: [{id, answer}] }
    if (!GAS_URL) {
        console.log("GAS_URL not set, mocking submission", data);
        return { status: "success", mock: true, score: 80 };
    }

    try {
        // defined Content-Type specifically to avoid preflight if possible, 
        // but GAS requires text/plain usually to parse simply in doPost(e).
        // Sending JSON as string in body.

        // Use 'no-cors' means we can't read response. 
        // We usually want to read response.
        // Google Apps Script `doPost` outputs JSON.
        // We need `redirect: "follow"`.

        const response = await fetch(GAS_URL, {
            method: 'POST',
            redirect: "follow",
            headers: {
                "Content-Type": "text/plain;charset=utf-8",
            },
            body: JSON.stringify(data)
        });

        return await response.json();

    } catch (error) {
        console.error("Failed to submit result:", error);
        return { status: "error", message: error.toString() };
    }
};

const mockQuestions = (n) => {
    const pool = [
        { id: 1, q: "What is 1+1?", options: ["1", "2", "3", "4"] },
        { id: 2, q: "Pixel Art is...", options: ["Retro", "Modern", "Bad", "Round"] },
        { id: 3, q: "React is a...", options: ["Database", "Framework", "Library", "Language"] },
        { id: 4, q: "Vite is fast?", options: ["Yes", "No", "Maybe", "Slow"] },
        { id: 5, q: "Best AI?", options: ["Gemini", "Others", "None", "All"] },
        { id: 6, q: "Sky color?", options: ["Blue", "Green", "Red", "Purple"] },
        { id: 7, q: "Grass color?", options: ["Green", "Blue", "Red", "Pink"] },
        { id: 8, q: "Water is...", options: ["Wet", "Dry", "Hard", "Gas"] },
    ];
    return pool.sort(() => 0.5 - Math.random()).slice(0, n);
};
