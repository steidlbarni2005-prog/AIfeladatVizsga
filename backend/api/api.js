const express = require('express');
const router = express.Router();
const database = require('../sql/database.js');
const fs = require('fs/promises');

//!Multer
const multer = require('multer'); //?npm install multer
const path = require('path');

const storage = multer.diskStorage({
    destination: (request, file, callback) => {
        callback(null, path.join(__dirname, '../uploads'));
    },
    filename: (request, file, callback) => {
        callback(null, Date.now() + '-' + file.originalname); //?egyedi név: dátum - file eredeti neve
    }
});

const upload = multer({ storage });

//!Endpoints:
//?GET /api/test
router.get('/test', (request, response) => {
    response.status(200).json({
        message: 'Ez a végpont működik.'
    });
});

//?GET /api/testsql
router.get('/testsql', async (request, response) => {
    try {
        const selectall = await database.selectall();
        response.status(200).json({
            message: 'Ez a végpont működik.',
            results: selectall
        });
    } catch (error) {
        response.status(500).json({
            message: 'Ez a végpont nem működik.'
        });
    }
});

router.get('/cars', async (request, response) => {
    try {
        const selectall = await database.selectCars();
        response.status(200).json({
            message: 'Ez a végpont működik.',
            results: selectall
        });
    } catch (error) {
        response.status(500).json({
            message: 'Ez a végpont nem működik.'
        });
    }
});

router.get('/statistics', async (request, response) => {
    try {
        const selectall = await database.selectCars();
        let markak = [];
        selectall.forEach((element1) => {
            let found = false;
            let i = 0;

            while (i < markak.length) {
                if (markak[i].marka == element1.brand) {
                    markak[i].db++;
                    found = true;
                }

                i++;
            }

            if (!found) {
                markak.push({ marka: element1.brand, db: 1 });
            }
        });
        response.status(200).json({
            message: 'Ez a végpont működik.',
            results: markak
        });
    } catch (error) {
        response.status(500).json({
            message: error.message
        });
    }
});
router.post('/addCar', upload.none(), async (request, response) => {
    let adatok = request.body;

    await database.uploadCar(
        adatok.brand,
        adatok.model,
        adatok.color,
        adatok.year,
        adatok.fuelType
    );
    try {
        response.status(200).json({
            message: 'Ez a végpont működik.',
            results: markak
        });
    } catch (error) {
        response.status(500).json({
            message: error.message
        });
    }
});
module.exports = router;
