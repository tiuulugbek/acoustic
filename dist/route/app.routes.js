"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const about_service_1 = require("../service/about-service");
const main_page_1 = require("../service/main.page");
let router = express_1.default.Router();
router.get('/services', about_service_1.services)
    .get('/services/:id', about_service_1.servicesById)
    .get('/about-cards', about_service_1.aboutCards)
    .get('/about-cards/:id', about_service_1.aboutCardsById)
    .get('/catalog-cards', about_service_1.catalogCards)
    .get('/catalog-cards/:id', about_service_1.catalogCardsById)
    .get('/child-cards', about_service_1.childCards)
    .get('/child-cards/:id', about_service_1.childCardsById)
    .get('/doctor-cards', about_service_1.doctorCards)
    .get('/doctor-cards/:id', about_service_1.doctorCardsById)
    .get('/company', about_service_1.company)
    .get('/company/:id', about_service_1.companyById)
    .get('/hearing-tool', about_service_1.hearingTools)
    .get('/company/:id/hearing-tool', about_service_1.hearingToolsByCompantId)
    .get('/hearing-tool/:id', about_service_1.hearingToolsById)
    .get('/main', main_page_1.mainPage)
    .get('/banner', main_page_1.banner);
exports.default = router;
