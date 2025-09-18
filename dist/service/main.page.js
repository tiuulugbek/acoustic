"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.banner = exports.mainPage = void 0;
const fs_1 = require("fs");
const path_1 = require("path");
const error_handle_1 = require("../utils/error.handle");
const services_dictonary = { ru: 'Наши услуги', uz: 'Bizning xizmatlarimiz' };
const child_dictonary = { ru: 'Дети и слух', uz: 'Bolalar eshitish vositalari' };
const catalog_dictonary = { ru: 'Каталог', uz: 'Katalog' };
const mission_dictonary = { ru: 'Наша миссия', uz: 'Bizning vazifamiz' };
const company_dictonary = { ru: 'Костные слуховые аппараты и импланты', uz: 'Suyak o‘tkazuvchanligi eshitish moslamalari va implantlar' };
const mainPage = (req, res, next) => {
    try {
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let services = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'services', `${lang}.json`), 'utf-8'));
        let child_cards = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'child_cards', `${lang}.json`), 'utf-8'));
        let category_cards = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'child_cards', `${lang}.json`), 'utf-8'));
        let about_cards = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'child_cards', `${lang}.json`), 'utf-8'));
        let coompany = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'company', `${lang}.json`), 'utf-8'));
        let mainservices = services.filter(el => el.main);
        let mainchild_cards = child_cards.filter(el => el.main);
        let mainabout_cards = about_cards.filter(el => el.main);
        let maincategory_cards = category_cards.filter(el => el.main);
        let mainPage = [];
        mainPage.push({
            title: services_dictonary[lang],
            layout: 'vertical',
            link: 'services',
            data: mainservices.map(el => ({ id: el.id, title: el.title, description: el.text, image: el.img }))
        });
        mainPage.push({
            title: child_dictonary[lang],
            layout: 'horizontal',
            link: 'child',
            data: mainchild_cards.map(el => ({ id: el.id, title: el.title, description: el.text, image: el.img }))
        });
        mainPage.push({
            title: catalog_dictonary[lang],
            layout: 'horizontal',
            link: 'catalog',
            data: maincategory_cards.map(el => ({ id: el.id, title: el.title, description: el.text, image: el.img }))
        });
        mainPage.push({
            title: company_dictonary[lang],
            layout: 'horizontal',
            link: 'company',
            data: coompany.map(el => ({ id: el.id, title: el.name, description: el.description, image: el.img, link: `/${el.id}/hearing-tool` }))
        });
        mainPage.push({
            title: mission_dictonary[lang],
            layout: 'vertical',
            link: 'about',
            data: mainabout_cards.map(el => ({ id: el.id, title: el.title, description: el.text, image: el.img }))
        });
        res.status(200).json(mainPage);
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.mainPage = mainPage;
const banner = (req, res, next) => {
    let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
    let banner = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'banner', `${lang}.json`), 'utf-8'));
    try {
        res.status(200).json(banner);
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.banner = banner;
