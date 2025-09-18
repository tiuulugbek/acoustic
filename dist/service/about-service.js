"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hearingToolsById = exports.hearingTools = exports.catalogCardsById = exports.childCardsById = exports.doctorCardsById = exports.aboutCardsById = exports.servicesById = exports.aboutCards = exports.childCards = exports.doctorCards = exports.services = exports.catalogCards = exports.company = exports.hearingToolsByCompantId = exports.companyById = void 0;
const fs_1 = require("fs");
const path_1 = require("path");
const error_handle_1 = require("../utils/error.handle");
const services = (req, res, next) => {
    try {
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'services', `${lang}.json`), 'utf-8'));
        res.status(200).json(result);
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.services = services;
const servicesById = (req, res, next) => {
    try {
        let { id } = req.params;
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'services', `${lang}.json`), 'utf-8'));
        result = result.find(el => el.id == id);
        res.status(200).json(result);
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.servicesById = servicesById;
const aboutCards = (req, res, next) => {
    try {
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'aboutcards', `${lang}.json`), 'utf-8'));
        res.status(200).json(result);
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.aboutCards = aboutCards;
const aboutCardsById = (req, res, next) => {
    try {
        let { id } = req.params;
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'aboutcards', `${lang}.json`), 'utf-8'));
        result = result.find(el => el.id == id);
        res.status(200).json(result);
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.aboutCardsById = aboutCardsById;
const childCards = (req, res, next) => {
    try {
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'child_cards', `${lang}.json`), 'utf-8'));
        res.status(200).json(result);
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.childCards = childCards;
const childCardsById = (req, res, next) => {
    try {
        let { id } = req.params;
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'child_cards', `${lang}.json`), 'utf-8'));
        result = result.find(el => el.id == id);
        res.status(200).json(result);
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.childCardsById = childCardsById;
const doctorCards = (req, res, next) => {
    try {
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'doctor_cards', `${lang}.json`), 'utf-8'));
        res.status(200).json(result);
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.doctorCards = doctorCards;
const doctorCardsById = (req, res, next) => {
    try {
        let { id } = req.params;
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'doctor_cards', `${lang}.json`), 'utf-8'));
        result = result.find(el => el.id == id);
        res.status(200).json(result);
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.doctorCardsById = doctorCardsById;
const catalogCards = (req, res, next) => {
    try {
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'catalogcards', `${lang}.json`), 'utf-8'));
        res.status(200).json(result);
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.catalogCards = catalogCards;
const catalogCardsById = (req, res, next) => {
    try {
        let { id } = req.params;
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'catalogcards', `${lang}.json`), 'utf-8'));
        result = result.find(el => el.id == id);
        res.status(200).json(result);
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.catalogCardsById = catalogCardsById;
const hearingTools = (req, res, next) => {
    try {
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'hearing_tools', `${lang}.json`), 'utf-8'));
        res.status(200).json(result);
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.hearingTools = hearingTools;
const hearingToolsById = (req, res, next) => {
    try {
        let { id } = req.params;
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'hearing_tools', `${lang}.json`), 'utf-8'));
        result = result.find(el => el.id == id);
        res.status(200).json(result);
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.hearingToolsById = hearingToolsById;
const hearingToolsByCompantId = (req, res, next) => {
    try {
        let { id } = req.params;
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'hearing_tools', `${lang}.json`), 'utf-8'));
        result = result.filter(el => el.company_id == id);
        res.status(200).json(result);
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.hearingToolsByCompantId = hearingToolsByCompantId;
const company = (req, res, next) => {
    try {
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'company', `${lang}.json`), 'utf-8'));
        res.status(200).json(result);
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.company = company;
const companyById = (req, res, next) => {
    try {
        let { id } = req.params;
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'company', `${lang}.json`), 'utf-8'));
        result = result.find(el => el.id == id);
        res.status(200).json(result);
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.companyById = companyById;
