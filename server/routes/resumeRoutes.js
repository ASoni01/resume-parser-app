import express from 'express';
import multer from 'multer';
import fs from 'fs';

import { createRequire } from 'module';

const require = createRequire(import.meta.url);

const pdf = require('pdf-parse');
import mammoth from 'mammoth';

import { parseResumeWithAI } from '../services/openaiParser.js';

const router = express.Router();
const upload = multer({
    dest: 'uploads/'
})

router.post('/upload', upload.single('resume'), async (req, resp) => {
    console.log("req",req.file)
    try {
        const file = req.file;
        if (!file) {
            return resp.status(400).json({
                message: 'No file uploaded'
            })
        }
        let extractedText = '';
        // PDF parsing
        if (file.mimetype === 'application/pdf') {
            const dataBuffer = fs.readFileSync(file.path);
            const pdfData = await pdf(dataBuffer);
            extractedText = pdfData.text;
        }
        // DOcx Parsing
        if (
            file.mimetype ===
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        ) {
            const result = await mammoth.extractRawText({
                path: file.path
            });
            extractedText = result.value;
        }
        const parsedData = await parseResumeWithAI(extractedText);
        console.log('ppp',parsedData)
        resp.json(parsedData);
    } catch (error) {
        console.log(error);   
        resp.status(500).json({
            message: 'Resume parsing failed',
          });
    }

})
export default router;