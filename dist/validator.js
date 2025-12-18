"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateForm = validateForm;
function validateForm(data) {
    const errors = [];
    if (data.name.length < 2) {
        errors.push("Name must be at least 2 characters long");
    }
    if (data.age < 1 || data.age > 120) {
        errors.push("Age must be between 1 and 120");
    }
    if (data.email.indexOf("@") === -1 || data.email.indexOf(".") === -1) {
        errors.push("Email must contain @ and a dot");
    }
    if (!data.consent) {
        errors.push("Consent is required");
    }
    return errors;
}
