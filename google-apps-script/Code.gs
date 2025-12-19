function doGet(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("題目");
  // Assume Row 1 is header, data starts from Row 2
  const data = sheet.getDataRange().getValues();
  const headers = data.shift(); // Remove header
  
  // Format: [題號, 題目, A, B, C, D, 解答]
  // Map to object
  const questions = data.map(row => ({
    id: row[0],
    q: row[1],
    options: [row[2], row[3], row[4], row[5]],
    a: row[6] // Answer index (1-4) or text? usually text matching option, or A/B/C/D. 
              // Let's assume the answer in sheet is the actual text or "A", "B"... 
              // To make it robust, let's assume the "解答" column contains the correct option text or "A"/"B"/"C"/"D" mapping.
              // For simplicity in this prompt, let's assume it stores 1, 2, 3, 4 corresponding to A, B, C, D.
              // actually user prompt said: "A, B, C, D, 解答". 
              // Let's standardize: The API will return the correct answer index (0-3) to the frontend? 
              // No, to avoid cheating, we should verify on server? 
              // But the prompt implies "Fetch N questions (excluding answer column)"... 
              // Wait, prompt says: "不包含解答欄位" (excluding answer column).
              // So the frontend CANNOT verify the answer? 
              // If frontend cannot verify, how does it calculate score?
              // Prompt says: "將作答結果傳送到 Google Apps Script 計算成績" (Send answers to GAS to calculate score).
              // OK. So doGet returns questions WITHOUT answers.
  }));

  // Shuffle and pick N
  const n = parseInt(e.parameter.count || 5);
  const shuffled = questions.sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, n).map(q => ({
    id: q.id,
    q: q.q,
    options: q.options
    // No 'a' sent to frontend
  }));

  return ContentService.createTextOutput(JSON.stringify(selected))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const json = JSON.parse(e.postData.contents);
    const userId = json.id;
    const userAnswers = json.answers; // Expecting { questionId: "UserAnswerText" or Index }
    
    const qSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("題目");
    const qData = qSheet.getDataRange().getValues();
    qData.shift(); // remove header
    
    // Map Question ID to Correct Answer
    const answerKey = {};
    qData.forEach(row => {
      // row[0] is ID, row[6] is Answer (assuming text)
      answerKey[row[0]] = String(row[6]).trim();
    });

    // Calculate Score
    let score = 0;
    let correctCount = 0;
    // Assuming simple score: 100 / total questions * correct
    // Or just count correct? Prompt says "PASS_THRESHOLD" (number of questions correct).
    // Let's calculate raw score and pass/fail based on threshold in frontend or backend?
    // Prompt says "calculate score" here.
    
    // Let's count correct answers
    // answers array: [{id: 1, answer: "Option A"}, ...] or object?
    // Let's assume list of objects to match question IDs
    
    userAnswers.forEach(ans => {
      const properAns = answerKey[ans.id];
      // ans.answer could be index (0-3) or text. 
      // Let's assume Frontend sends the TEXT of the chosen option.
      if (properAns && String(ans.answer).trim() === properAns) {
        correctCount++;
      }
    });

    const totalQuestions = userAnswers.length;
    const finalScore = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    
    // Update "回答" Sheet
    updateUserStats(userId, finalScore, correctCount);

    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      score: finalScore,
      correctCount: correctCount,
      total: totalQuestions
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: err.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function updateUserStats(id, score, correctCount) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("回答");
  const data = sheet.getDataRange().getValues();
  // Headers: ID, 闖關次數, 總分, 最高分, 第一次通關分數, 花了幾次通關, 最近遊玩時間
  
  let rowIndex = -1;
  // Find user row (skip header)
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0]) === String(id)) {
      rowIndex = i;
      break;
    }
  }

  const now = new Date();
  // Threshold from script property or hardcoded? User said environment variable... 
  // Wait, GAS env vars are Script Properties. But we don't have easy access to set them from here for the user.
  // We can just rely on the score passed or just record data.
  // The 'PASS_THRESHOLD' is likely a Frontend check for UI, but for "Spent how many tries to pass", we need to know what "Pass" is.
  // Let's assume Pass is handled here or we just record raw data.
  // "花了幾次通關" (How many tries to pass). This implies we need to check if this attempt is a PASS.
  // Let's assume we read a ScriptProperty 'PASS_THRESHOLD' or default to 3.
  const threshold = parseInt(PropertiesService.getScriptProperties().getProperty('PASS_THRESHOLD') || 3);
  const isPass = correctCount >= threshold;

  if (rowIndex > -1) {
    // Update existing
    // ID, Count, TotalScore(Sum?), MaxScore, FirstPassScore, TriesToPass, LastTime
    // Column indexes: 0, 1, 2, 3, 4, 5, 6
    
    const row = data[rowIndex];
    let count = row[1] + 1;
    let totalScore = row[2] + score; // "總分" might mean accumulated score over all games? Or current? Usually "Total Score" in games means cumulative.
    let maxScore = Math.max(row[3], score);
    let firstPassScore = row[4];
    let triesToPass = row[5];
    
    // Update First Pass logic
    if (isPass && firstPassScore === "") {
        firstPassScore = score;
        triesToPass = count; // This is the Nth try that they passed
    }
    
    // Update Row
    // Note: getRange is 1-indexed. RowIndex is 0-indexed from getValues
    // We want to write to rowIndex + 1
    const range = sheet.getRange(rowIndex + 1, 2, 1, 6); // Update cols 2-7
    range.setValues([[count, totalScore, maxScore, firstPassScore, triesToPass, now]]);
    
  } else {
    // Create new
    // If passed on first try
    let firstPassScore = isPass ? score : "";
    let triesToPass = isPass ? 1 : "";
    
    sheet.appendRow([id, 1, score, score, firstPassScore, triesToPass, now]);
  }
}

function setup() {
   // Run this once to setup script properties if needed
   PropertiesService.getScriptProperties().setProperty('PASS_THRESHOLD', '3');
}
