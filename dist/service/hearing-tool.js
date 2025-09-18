"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteHearingTool = exports.updateHearingTool = exports.addHearingTool = exports.getHearingTool = void 0;
const fs_1 = require("fs");
const path_1 = require("path");
const error_handle_1 = require("../utils/error.handle");
const getHearingTool = (req, res, next) => {
    try {
        let { id } = req.params;
        let result_uz = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'hearing_tools', `uz.json`), 'utf-8'));
        let result_ru = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'hearing_tools', `ru.json`), 'utf-8'));
        result_uz = result_uz.find(el => el.id == id);
        result_ru = result_ru.find(el => el.id == id);
        res.status(200).json(Object.assign(Object.assign({}, result_uz), { name: {
                uz: result_uz.name,
                ru: result_ru.name
            }, description: {
                uz: result_uz.description,
                ru: result_ru.description
            } }));
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.getHearingTool = getHearingTool;
const addHearingTool = (req, res, next) => {
    const { img, description, inCash, name, price, company_id, catalog_id } = req.body;
    try {
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result_ru = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'hearing_tools', `ru.json`), 'utf-8'));
        result_ru.push({
            id: result_ru.at(-1).id ? result_ru.at(-1).id + 1 : 1,
            img: img,
            inCash,
            price,
            catalog_id: catalog_id,
            company_id: company_id,
            name: name['ru'],
            description: description['ru']
        });
        let result_uz = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'hearing_tools', `uz.json`), 'utf-8'));
        result_uz.push({
            id: result_uz.at(-1).id ? result_uz.at(-1).id + 1 : 1,
            img: img,
            inCash,
            price,
            name: name['uz'],
            company_id: company_id,
            catalog_id: catalog_id,
            description: description['uz']
        });
        (0, fs_1.writeFileSync)((0, path_1.join)(process.cwd(), 'database', 'hearing_tools', `ru.json`), JSON.stringify(result_ru, null, 4));
        (0, fs_1.writeFileSync)((0, path_1.join)(process.cwd(), 'database', 'hearing_tools', `uz.json`), JSON.stringify(result_uz, null, 4));
        res.status(201).json({ message: "Successfully" });
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.addHearingTool = addHearingTool;
const updateHearingTool = (req, res, next) => {
    const { img, inCash, name, price, description, company_id, catalog_id } = req.body;
    const { id } = req.params;
    try {
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result_ru = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'hearing_tools', `ru.json`), 'utf-8'));
        let result_uz = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'hearing_tools', `uz.json`), 'utf-8'));
        result_ru.map(el => {
            if (el.id == id) {
                el.img = (img ? img : el.img),
                    el.inCash = (inCash ? inCash : el.inCash);
                el.name = (name ? name['ru'] : el.name);
                el.price = (price ? price : el.price);
                el.catalog_id = catalog_id ? catalog_id : el.catalog_id;
                el.company_id = (company_id ? company_id : el.company_id);
                el.description = (description ? description['ru'] : el.description);
            }
        });
        result_uz.map(el => {
            if (el.id == id) {
                el.img = (img ? img : el.img),
                    el.inCash = (inCash ? inCash : el.inCash);
                el.name = (name ? name['uz'] : el.name);
                el.price = (price ? price : el.price);
                el.catalog_id = catalog_id ? catalog_id : el.catalog_id;
                el.company_id = (company_id ? company_id : el.company_id);
                el.description = (description ? description['uz'] : el.description);
            }
        });
        (0, fs_1.writeFileSync)((0, path_1.join)(process.cwd(), 'database', 'hearing_tools', `ru.json`), JSON.stringify(result_ru, null, 4));
        (0, fs_1.writeFileSync)((0, path_1.join)(process.cwd(), 'database', 'hearing_tools', `uz.json`), JSON.stringify(result_uz, null, 4));
        res.status(200).json({ message: "Successfully" });
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.updateHearingTool = updateHearingTool;
const deleteHearingTool = (req, res, next) => {
    const { id } = req.params;
    try {
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result_ru = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'hearing_tools', `ru.json`), 'utf-8'));
        let result_uz = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'hearing_tools', `uz.json`), 'utf-8'));
        result_ru = result_ru.filter(el => el.id != id);
        result_uz = result_uz.filter(el => el.id != id);
        (0, fs_1.writeFileSync)((0, path_1.join)(process.cwd(), 'database', 'hearing_tools', `ru.json`), JSON.stringify(result_ru, null, 4));
        (0, fs_1.writeFileSync)((0, path_1.join)(process.cwd(), 'database', 'hearing_tools', `uz.json`), JSON.stringify(result_uz, null, 4));
        res.status(200).json({ message: "Successfully" });
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.deleteHearingTool = deleteHearingTool;
