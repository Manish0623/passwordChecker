import React, { useState } from "react";

const PasswordChecker = () => {
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState("");

  const checkPassword = (pwd) => {
    if (!pwd) {
      setStrength("");
      return;
    }

    if (pwd.length < 6) {
      setStrength("Weak");
      return;
    }

    const mediumRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
    const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (strongRegex.test(pwd)) {
      setStrength("Strong");
    } else if (mediumRegex.test(pwd)) {
      setStrength("Medium");
    } else {
      setStrength("Weak");
    }
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    checkPassword(value);
  };

  const getStrengthColor = () => {
    switch (strength) {
      case "Weak":
        return "bg-red-500";
      case "Medium":
        return "bg-yellow-400";
      case "Strong":
        return "bg-green-500";
      default:
        return "bg-gray-200";
    }
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6 text-purple-700">
          Password Strength Checker
        </h2>
        <input
          type="password"
          value={password}
          onChange={handleChange}
          placeholder="Enter your password"
          className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
        />
        {strength && (
          <div className="flex items-center space-x-2">
            <div className={`h-2 w-full rounded ${getStrengthColor()}`}></div>
            <span className="font-semibold">{strength}</span>
          </div>
        )}
        <p className="text-gray-500 text-sm mt-3">
          Password should be at least 6 characters. Strong passwords include uppercase, lowercase, numbers, and special characters.
        </p>
      </div>
    </div>
  );
};

export default PasswordChecker;
