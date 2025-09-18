"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteDoctorCard = exports.updateDoctorCard = exports.addDoctorCard = exports.getDoctorCard = void 0;
const fs_1 = require("fs");
const path_1 = require("path");
const error_handle_1 = require("../utils/error.handle");
const getDoctorCard = (req, res, next) => {
    try {
        let { id } = req.params;
        let result_uz = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'doctor_cards', `uz.json`), 'utf-8'));
        let result_ru = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'doctor_cards', `ru.json`), 'utf-8'));
        result_uz = result_uz.find(el => el.id == id);
        result_ru = result_ru.find(el => el.id == id);
        res.status(200).json(Object.assign(Object.assign({}, result_uz), { doctorsName: {
                uz: result_uz.doctorsName,
                ru: result_ru.doctorsName
            }, aboutDoctor: {
                uz: result_uz.aboutDoctor,
                ru: result_ru.aboutDoctor
            }, experience: {
                uz: result_uz.experience,
                ru: result_ru.experience
            } }));
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.getDoctorCard = getDoctorCard;
const addDoctorCard = (req, res, next) => {
    const { link, img, doctorsName, aboutDoctor, experience, main, } = req.body;
    try {
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result_ru = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'doctor_cards', `ru.json`), 'utf-8'));
        result_ru.push({
            id: result_ru.at(-1).id ? result_ru.at(-1).id + 1 : 1,
            link: link,
            img: img,
            main: main,
            doctorsName: doctorsName['ru'],
            aboutDoctor: aboutDoctor['ru'],
            experience: experience['ru']
        });
        let result_uz = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'doctor_cards', `uz.json`), 'utf-8'));
        result_uz.push({
            id: result_uz.at(-1).id ? result_uz.at(-1).id + 1 : 1,
            link: link,
            img: img,
            main: main,
            doctorsName: doctorsName['uz'],
            aboutDoctor: aboutDoctor['uz'],
            experience: experience['uz']
        });
        (0, fs_1.writeFileSync)((0, path_1.join)(process.cwd(), 'database', 'doctor_cards', `ru.json`), JSON.stringify(result_ru, null, 4));
        (0, fs_1.writeFileSync)((0, path_1.join)(process.cwd(), 'database', 'doctor_cards', `uz.json`), JSON.stringify(result_uz, null, 4));
        res.status(201).json({ message: "Successfully" });
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.addDoctorCard = addDoctorCard;
const updateDoctorCard = (req, res, next) => {
    const { link, img, doctorsName, aboutDoctor, main, experience } = req.body;
    const { id } = req.params;
    try {
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result_ru = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'doctor_cards', `ru.json`), 'utf-8'));
        let result_uz = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'doctor_cards', `uz.json`), 'utf-8'));
        result_ru.map(el => {
            if (el.id == id) {
                el.img = (img ? img : el.img),
                    el.main = main,
                    el.doctorsName = (doctorsName ? doctorsName['ru'] : el.doctorsName);
                el.aboutDoctor = (aboutDoctor ? aboutDoctor['ru'] : el.aboutDoctor);
                el.aboutDoctor = (experience ? experience['ru'] : el.experience);
                el.link = (link ? link : el.link);
            }
        });
        result_uz.map(el => {
            if (el.id == id) {
                el.img = (img ? img : el.img),
                    el.main = main,
                    el.doctorsName = (doctorsName ? doctorsName['uz'] : el.doctorsName);
                el.aboutDoctor = (aboutDoctor ? aboutDoctor['uz'] : el.aboutDoctor);
                el.aboutDoctor = (experience ? experience['uz'] : el.experience);
                el.link = (link ? link : el.link);
            }
        });
        (0, fs_1.writeFileSync)((0, path_1.join)(process.cwd(), 'database', 'doctor_cards', `ru.json`), JSON.stringify(result_ru, null, 4));
        (0, fs_1.writeFileSync)((0, path_1.join)(process.cwd(), 'database', 'doctor_cards', `uz.json`), JSON.stringify(result_uz, null, 4));
        res.status(200).json({ message: "Successfully" });
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.updateDoctorCard = updateDoctorCard;
const deleteDoctorCard = (req, res, next) => {
    const { id } = req.params;
    try {
        let lang = ['ru', 'uz'].includes(req.headers['accept-language']) ? req.headers['accept-language'] : 'ru';
        let result_ru = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'doctor_cards', `ru.json`), 'utf-8'));
        let result_uz = JSON.parse((0, fs_1.readFileSync)((0, path_1.join)(process.cwd(), 'database', 'doctor_cards', `uz.json`), 'utf-8'));
        result_ru = result_ru.filter(el => el.id != id);
        result_uz = result_uz.filter(el => el.id != id);
        (0, fs_1.writeFileSync)((0, path_1.join)(process.cwd(), 'database', 'doctor_cards', `ru.json`), JSON.stringify(result_ru, null, 4));
        (0, fs_1.writeFileSync)((0, path_1.join)(process.cwd(), 'database', 'doctor_cards', `uz.json`), JSON.stringify(result_uz, null, 4));
        res.status(200).json({ message: "Successfully" });
    }
    catch (error) {
        next(new error_handle_1.ClientError(error.message, 403));
    }
};
exports.deleteDoctorCard = deleteDoctorCard;
