"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// src/index.ts
console.log("=== ВАЛІДАТОР ФОРМИ ===");
console.log("");
const validator_1 = require("./validator");
const testData1 = {
    name: "Катерина",
    age: 21,
    email: "kateryna@gmail.com",
    consent: true
};
console.log("Тест 1 (правильний):");
console.log("Дані:", testData1);
console.log("Результат:", (0, validator_1.validateForm)(testData1));
console.log("");
const testData2 = {
    name: "Катерина",
    age: 121,
    email: "kateryna@invalid",
    consent: false
};
console.log("Тест 2 (помилки):");
console.log("Дані:", testData2);
console.log("Результат:", (0, validator_1.validateForm)(testData2));
