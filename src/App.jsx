import React from "react";
export default function PasswordStrengthAnalyzer() {
  const [password, setPassword] = React.useState("");
  const [history, setHistory] = React.useState([]);

  const commonPasswords = [
    "123456",
    "password",
    "qwerty",
    "admin",
    "welcome",
    "abc123",
  ];

  const analyzePassword = (pwd) => {
    let score = 0;
    const feedback = [];

    // Length Check
    if (pwd.length >= 12) {
      score += 30;
    } else if (pwd.length >= 8) {
      score += 20;
      feedback.push("Use at least 12 characters for better security.");
    } else {
      feedback.push("Password is too short.");
    }

    // Uppercase Check
    if (/[A-Z]/.test(pwd)) {
      score += 15;
    } else {
      feedback.push("Add uppercase letters.");
    }

    // Lowercase Check
    if (/[a-z]/.test(pwd)) {
      score += 15;
    } else {
      feedback.push("Add lowercase letters.");
    }

    // Number Check
    if (/[0-9]/.test(pwd)) {
      score += 15;
    } else {
      feedback.push("Include numbers.");
    }

    // Special Character Check
    if (/[^A-Za-z0-9]/.test(pwd)) {
      score += 15;
    } else {
      feedback.push("Use special characters like @, #, $, etc.");
    }

    // Common Password Check
    if (commonPasswords.includes(pwd.toLowerCase())) {
      score = 10;
      feedback.push("This is a very common password.");
    }

    // Password Reuse Check
    if (history.includes(pwd)) {
      feedback.push("This password was already used before.");
      score -= 20;
    }

    // Prevent negative scores
    if (score < 0) score = 0;

    let strength = "Weak";

    if (score >= 80) {
      strength = "Strong";
    } else if (score >= 50) {
      strength = "Medium";
    }

    return { score, strength, feedback };
  };

  const generateStrongPassword = () => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";

    let generated = "";

    for (let i = 0; i < 16; i++) {
      generated += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    return generated;
  };

  const result = analyzePassword(password);

  const savePassword = () => {
    if (password.trim() !== "") {
      setHistory([...history, password]);
      alert("Password saved to history.");
    }
  };

  const getColor = () => {
    if (result.strength === "Strong") return "text-green-600";
    if (result.strength === "Medium") return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-2xl rounded-3xl p-8 max-w-2xl w-full">
        <h1 className="text-4xl font-bold text-center mb-2">
          Password Strength Analyzer
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Analyze password security using cryptography concepts.
        </p>

        <div className="space-y-4">
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border-2 border-gray-300 rounded-2xl p-4 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <div>
            <div className="flex justify-between mb-2">
              <span className="font-semibold">Strength Score</span>
              <span>{result.score}/100</span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
              <div
                className={`h-4 rounded-full transition-all duration-500 ${
                  result.score >= 80
                    ? "bg-green-500"
                    : result.score >= 50
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }`}
                style={{ width: `${result.score}%` }}
              ></div>
            </div>
          </div>

          <h2 className={`text-2xl font-bold ${getColor()}`}>
            {result.strength} Password
          </h2>

          <div>
            <h3 className="font-semibold mb-2">Security Suggestions</h3>

            <ul className="list-disc pl-5 text-gray-700 space-y-1">
              {result.feedback.length > 0 ? (
                result.feedback.map((item, index) => (
                  <li key={index}>{item}</li>
                ))
              ) : (
                <li>Your password looks secure.</li>
              )}
            </ul>
          </div>

          <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200">
            <h3 className="font-semibold mb-2">Suggested Strong Password</h3>
            <p className="font-mono break-all text-blue-700">
              {generateStrongPassword()}
            </p>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              onClick={savePassword}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-2xl transition"
            >
              Save Password
            </button>

            <button
              onClick={() => {
                setPassword("");
              }}
              className="flex-1 bg-gray-700 hover:bg-gray-800 text-white font-semibold py-3 rounded-2xl transition"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="mt-10 bg-blue-50 border border-blue-200 rounded-2xl p-5">
          <h2 className="text-xl font-bold mb-3">Project Features</h2>

          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li>Password length and complexity analysis</li>
            <li>Uppercase, lowercase, numbers, and special character checks</li>
            <li>Common password detection</li>
            <li>Password reuse prevention using history</li>
            <li>Strong password generator</li>
            <li>Responsive LinkedIn-ready UI</li>
          </ul>
        </div>

        <div className="mt-8 bg-gray-900 text-white rounded-2xl p-5">
          <h2 className="text-xl font-bold mb-3">Technologies Used</h2>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="bg-gray-800 rounded-xl p-3">React.js</div>
            <div className="bg-gray-800 rounded-xl p-3">JavaScript</div>
            <div className="bg-gray-800 rounded-xl p-3">Tailwind CSS</div>
            <div className="bg-gray-800 rounded-xl p-3">Regex Validation</div>
          </div>
        </div>
      </div>
    </div>
  );
}
