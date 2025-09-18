"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCatalogCard = exports.updateCatalogCard = exports.addCatalogCard = exports.getCatalogCard = void 0;
const fs_1 = require("fs");
const path_1 = require("path");
const error_handle_1 = require("../utils/error.handle");
const getCatalogCard = (req, res, next) => {
    try {
        let { id } = req.params;
        let result_uz = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'catalogcards', `uz.json`), 'utf-8'));
        let result_ru = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'catalogcards', `ru.json`), 'utf-8'));
        result_uz = result_uz.find(el => el.id == id);
        result_ru = result_ru.find(el => el.id == id);
        res.status(200).json(Object.assign(Object.assign({}, result_uz), { title: {
                uz: result_uz.title,
                ru: result_ru.title
            }, text: {
                uz: result_uz.text,
                ru: result_ru.text
            }, post: {
                uz: result_uz.post,
                ru: result_ru.post
            } }));
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.getCatalogCard = getCatalogCard;
const addCatalogCard = (req, res, next) => {
    const { link, img, text, title, main, post, img_post } = req.body;
    try {
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result_ru = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'catalogcards', `ru.json`), 'utf-8'));
        result_ru.push({
            id: result_ru.at(-1).id ? result_ru.at(-1).id + 1 : 1,
            link: link,
            img: img,
            title: title['ru'],
            post: post['ru'],
            img_post: img_post,
            main: main,
            text: text['ru'],
        });
        let result_uz = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'catalogcards', `uz.json`), 'utf-8'));
        result_uz.push({
            id: result_uz.at(-1).id ? result_uz.at(-1).id + 1 : 1,
            link: link,
            img: img,
            title: title['uz'],
            img_post: img_post,
            main: main,
            post: post['uz'],
            text: text['uz'],
        });
        (0, fs_1.writeFileSync)((0, path_1.join)(process.cwd(), 'database', 'catalogcards', `ru.json`), JSON.stringify(result_ru, null, 4));
        (0, fs_1.writeFileSync)((0, path_1.join)(process.cwd(), 'database', 'catalogcards', `uz.json`), JSON.stringify(result_uz, null, 4));
        res.status(201).json({ message: "Successfully" });
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.addCatalogCard = addCatalogCard;
const updateCatalogCard = (req, res, next) => {
    const { link, img, title, text, img_post, main, post } = req.body;
    const { id } = req.params;
    try {
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result_ru = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'catalogcards', `ru.json`), 'utf-8'));
        let result_uz = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'catalogcards', `uz.json`), 'utf-8'));
        result_ru.map(el => {
            if (el.id == id) {
                el.img = (img ? img : el.img),
                    el.title = (title ? title['ru'] : el.title);
                el.text = (text ? text['ru'] : el.text);
                el.post = (post ? post['ru'] : el.post);
                el.img_post = (img_post ? img_post : el.img_post);
                el.main = main;
                el.link = (link ? link : el.link);
            }
        });
        result_uz.map(el => {
            if (el.id == id) {
                el.img = (img ? img : el.img),
                    el.title = (title ? title['uz'] : el.title);
                el.text = (text ? text['uz'] : el.text);
                el.post = (post ? post['uz'] : el.post);
                el.img_post = (img_post ? img_post : el.img_post);
                el.main = main;
                el.link = (link ? link : el.link);
            }
        });
        (0, fs_1.writeFileSync)((0, path_1.join)(process.cwd(), 'database', 'catalogcards', `ru.json`), JSON.stringify(result_ru, null, 4));
        (0, fs_1.writeFileSync)((0, path_1.join)(process.cwd(), 'database', 'catalogcards', `uz.json`), JSON.stringify(result_uz, null, 4));
        res.status(200).json({ message: "Successfully" });
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.updateCatalogCard = updateCatalogCard;
const deleteCatalogCard = (req, res, next) => {
    const { id } = req.params;
    try {
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result_ru = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'catalogcards', `ru.json`), 'utf-8'));
        let result_uz = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'catalogcards', `uz.json`), 'utf-8'));
        result_ru = result_ru.filter(el => el.id != id);
        result_uz = result_uz.filter(el => el.id != id);
        (0, fs_1.writeFileSync)((0, path_1.join)(process.cwd(), 'database', 'catalogcards', `ru.json`), JSON.stringify(result_ru, null, 4));
        (0, fs_1.writeFileSync)((0, path_1.join)(process.cwd(), 'database', 'catalogcards', `uz.json`), JSON.stringify(result_uz, null, 4));
        res.status(200).json({ message: "Successfully" });
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.deleteCatalogCard = deleteCatalogCard;
