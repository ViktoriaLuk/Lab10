// src/index.ts
console.log("=== ВАЛІДАТОР ФОРМИ ===");
console.log("");

import { FormData } from './types';
import { validateForm } from './validator';

const testData1: FormData = {
    name: "Катерина",
    age: 21,
    email: "kateryna@gmail.com",
    consent: true
};

console.log("Тест 1 (правильний):");
console.log("Дані:", testData1);
console.log("Результат:", validateForm(testData1));
console.log("");

const testData2: FormData = {
    name: "Катерина",
    age: 121,
    email: "kateryna@invalid",
    consent: false
};

console.log("Тест 2 (помилки):");
console.log("Дані:", testData2);
console.log("Результат:", validateForm(testData2));
