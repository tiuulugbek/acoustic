"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const cors_1 = __importDefault(require("cors"));
require("reflect-metadata");
const app_routes_1 = __importDefault(require("./route/app.routes"));
const admin_routes_1 = __importDefault(require("./route/admin.routes"));
const dotenv = __importStar(require("dotenv"));
const multer_1 = __importDefault(require("multer"));
dotenv.config();
const app = (0, express_1.default)();
app.use((0, cors_1.default)()); // Enable CORS
app.use(express_1.default.json({ limit: '100mb' })); // Parse JSON bodies with a limit of 50mb
app.use(express_1.default.urlencoded({ extended: true, limit: '100mb' })); // Parse URL-encoded bodies with a limit of 50mb
app.use(express_1.default.static(path_1.default.join(process.cwd(), 'files')));
// Configure multer for file uploads
const storage = multer_1.default.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path_1.default.join(process.cwd(), 'files/images')); // Set upload directory
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, uniqueSuffix + '-' + file.originalname); // Generate unique file name
    },
});
const upload = (0, multer_1.default)({ storage });
// File upload endpoint
app.post('/upload', upload.single('file'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded' });
    }
    req.file.path = req.file.path.replace('/var/www/backend.acoustic.uz/files', process.env.STORAGE_URL); ///
    res.status(200).json({
        message: 'File uploaded successfully',
        file: req.file,
    });
});
app.use('/admin/', admin_routes_1.default);
app.use('/api', app_routes_1.default);
app.use((err, req, res, next) => {
    var _a;
    console.log(err);
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error';
    return res.status(err.statusCode).json({
        statusCode: err.statusCode,
        error: (_a = err.error) !== null && _a !== void 0 ? _a : {},
        status: err.status,
        message: err.statusCode == 500 ? "Internal Server Error" : err.message
    });
});
process.on('unhandledRejection', (err) => {
    console.error('UNHANDLED REJECTION! 💥 Shutting down...');
    console.log(err);
    process.exit();
});
app.listen(3000);
