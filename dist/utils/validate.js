"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateRequest = validateRequest;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const error_handle_1 = require("./error.handle");
const services_dto_1 = require("../service/dto/services.dto");
const about_cards_dto_1 = require("../service/dto/about.cards.dto");
const catalog_cards_dto_1 = require("../service/dto/catalog.cards.dto");
const doctor_cards_dto_1 = require("../service/dto/doctor.cards.dto");
const hearing_tool_1 = require("../service/dto/hearing.tool");
const company_dto_1 = require("../service/dto/company.dto");
const paths = {
    '/services-POST-body': services_dto_1.CreateServiceDto,
    '/services/:id-PUT-body': services_dto_1.UpdateServiceDto,
    '/services/:id-PUT-param': services_dto_1.ParamId,
    '/services/:id-DELETE-param': services_dto_1.ParamId,
    '/about-cards-POST-body': about_cards_dto_1.CreateAboutCardsDto,
    '/about-cards/:id-PUT-body': about_cards_dto_1.UpdateAboutCardsDto,
    '/about-cards/:id-PUT-param': services_dto_1.ParamId,
    '/about-cards/:id-DELETE-param': services_dto_1.ParamId,
    '/child-cards-POST-body': services_dto_1.CreateServiceDto,
    '/child-cards/:id-PUT-body': services_dto_1.UpdateServiceDto,
    '/child-cards/:id-PUT-param': services_dto_1.ParamId,
    '/child-cards/:id-DELETE-param': services_dto_1.ParamId,
    '/doctor-cards-POST-body': doctor_cards_dto_1.CreateDoctorDto,
    '/doctor-cards/:id-PUT-body': doctor_cards_dto_1.UpdateDoctorDto,
    '/doctor-cards/:id-PUT-param': services_dto_1.ParamId,
    '/doctor-cards/:id-DELETE-param': services_dto_1.ParamId,
    '/catalog-cards-POST-body': catalog_cards_dto_1.CreateCatalogCardsDto,
    '/catalog-cards/:id-PUT-body': catalog_cards_dto_1.UpdateCatalogCardsDto,
    '/catalog-cards/:id-PUT-param': services_dto_1.ParamId,
    '/catalog-cards/:id-DELETE-param': services_dto_1.ParamId,
    '/hearing-tool-POST-body': hearing_tool_1.CreateHearingToolDto,
    '/hearing-tool/:id-PUT-body': hearing_tool_1.UpdateHearingToolDto,
    '/hearing-tool/:id-PUT-param': services_dto_1.ParamId,
    '/hearing-tool/:id-DELETE-param': services_dto_1.ParamId,
    '/company-POST-body': company_dto_1.CreateCompanyDto,
    '/company/:id-PUT-body': company_dto_1.UpdateCompanyDto,
    '/company/:id-PUT-param': services_dto_1.ParamId,
    '/company/:id/hearing-tools-GET-param': services_dto_1.ParamId,
    '/company/:id-DELETE-param': services_dto_1.ParamId,
};
function validateRequest(req, res, next) {
    let path = req.route.path;
    console.log(path);
    const responseInstanceBody = (0, class_transformer_1.plainToInstance)(paths[`${path}-${req.method}-body`], req.body);
    const responseInstanceParams = (0, class_transformer_1.plainToInstance)(paths[`${path}-${req.method}-param`], (Object.keys(req.query).length ? req.query : req.params));
    const errorsBody = (0, class_validator_1.validateSync)(responseInstanceBody);
    const errorsParams = (0, class_validator_1.validateSync)(responseInstanceParams);
    if (paths[`${path}-${req.method}-body`] != undefined && errorsBody.length > 0) {
        next(new error_handle_1.ClientError('Validation error body', 403, buildError(errorsBody)));
    }
    if (paths[`${path}-${req.method}-param`] != undefined && errorsParams.length > 0) {
        next(new error_handle_1.ClientError('Validation error param', 403, buildError(errorsParams)));
    }
    return next();
}
function buildError(errors) {
    const result = {};
    errors.forEach(el => {
        if (el.children.length) {
            el.children.forEach(child => {
                if (child.children.length) {
                    result[child.property] = this.buildError(child);
                }
                else {
                    Object.entries(child.constraints).forEach((constraint) => {
                        result[child.property] = `${el.property}.${child.constraints[constraint[0]]}`;
                    });
                }
            });
        }
        else {
            Object.entries(el.constraints).forEach((constraint) => {
                result[el.property] = el.constraints[constraint[0]];
            });
        }
    });
    return result;
}
