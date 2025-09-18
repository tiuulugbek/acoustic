"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const admin_services_service_1 = require("../service/admin-services-service");
const validate_1 = require("../utils/validate");
const admin_aboutcards_service_1 = require("../service/admin-aboutcards-service");
const admin_childcards_service_1 = require("../service/admin-childcards-service");
const admin_doctor_service_1 = require("../service/admin-doctor-service");
const admin_catalog_service_1 = require("../service/admin-catalog-service");
const hearing_tool_1 = require("../service/hearing-tool");
const company_service_1 = require("../service/company-service");
let router = express_1.default.Router();
router.post('/services', validate_1.validateRequest, admin_services_service_1.addService)
    .get('/services/:id', validate_1.validateRequest, admin_services_service_1.getService)
    .put('/services/:id', validate_1.validateRequest, admin_services_service_1.updateService)
    .delete('/services/:id', validate_1.validateRequest, admin_services_service_1.deleteService)
    .post('/child-cards', validate_1.validateRequest, admin_childcards_service_1.addChildCard)
    .get('/child-cards/:id', validate_1.validateRequest, admin_childcards_service_1.getChildCard)
    .put('/child-cards/:id', validate_1.validateRequest, admin_childcards_service_1.updateChildCard)
    .delete('/child-cards/:id', validate_1.validateRequest, admin_childcards_service_1.deleteChildCard)
    .post('/doctor-cards', validate_1.validateRequest, admin_doctor_service_1.addDoctorCard)
    .get('/doctor-cards/:id', validate_1.validateRequest, admin_doctor_service_1.getDoctorCard)
    .put('/doctor-cards/:id', validate_1.validateRequest, admin_doctor_service_1.updateDoctorCard)
    .delete('/doctor-cards/:id', validate_1.validateRequest, admin_doctor_service_1.deleteDoctorCard)
    .post('/about-cards', validate_1.validateRequest, admin_aboutcards_service_1.addAboutCards)
    .get('/about-cards/:id', validate_1.validateRequest, admin_aboutcards_service_1.getAboutCard)
    .put('/about-cards/:id', validate_1.validateRequest, admin_aboutcards_service_1.updateAboutCards)
    .delete('/about-cards/:id', validate_1.validateRequest, admin_aboutcards_service_1.deleteAboutCards)
    .post('/catalog-cards', validate_1.validateRequest, admin_catalog_service_1.addCatalogCard)
    .get('/catalog-cards/:id', validate_1.validateRequest, admin_catalog_service_1.getCatalogCard)
    .put('/catalog-cards/:id', validate_1.validateRequest, admin_catalog_service_1.updateCatalogCard)
    .delete('/catalog-cards/:id', validate_1.validateRequest, admin_catalog_service_1.deleteCatalogCard)
    .post('/hearing-tool', validate_1.validateRequest, hearing_tool_1.addHearingTool)
    .get('/hearing-tool/:id', validate_1.validateRequest, hearing_tool_1.getHearingTool)
    .put('/hearing-tool/:id', validate_1.validateRequest, hearing_tool_1.updateHearingTool)
    .delete('/hearing-tool/:id', validate_1.validateRequest, hearing_tool_1.deleteHearingTool)
    .post('/company', validate_1.validateRequest, company_service_1.addCompany)
    .get('/company/:id', validate_1.validateRequest, company_service_1.getCompany)
    .put('/company/:id', validate_1.validateRequest, company_service_1.updateCompany)
    .delete('/company/:id', validate_1.validateRequest, company_service_1.deleteCompany);
exports.default = router;
