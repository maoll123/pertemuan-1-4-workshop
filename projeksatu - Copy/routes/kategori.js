var express = require('express');
var router = express.Router();

var connection = require('../config/database.js');

// list all categories
router.get('/', function (req, res, next) {
    connection.query(
        'SELECT * FROM kategori ORDER BY id_kategori DESC',
        function (err, rows) {
            if (err) {
                req.flash('error', err);
                res.render('kategori/index', { data: [] });
            } else {
                if (rows.length === 0) {
                    
                    req.flash('info', 'Belum ada kategori dalam database. Silakan tambah.');
                }
                res.render('kategori/index', {
                    data: rows
                });
            }
        }
    );
});


router.get('/create', function (req, res, next) {
    res.render('kategori/create');
});


router.post('/create', function (req, res, next) {
    var nama = req.body.nama_kategori;
    connection.query(
        'INSERT INTO kategori (nama_kategori) VALUES (?)',
        [nama],
        function (err, result) {
            if (err) {
                req.flash('error', err);
                return res.redirect('/kategori');
            }
            req.flash('success', 'Kategori berhasil ditambahkan');
            res.redirect('/kategori');
        }
    );
});

// show edit form
router.get('/edit/:id', function (req, res, next) {
    var id = req.params.id;
    connection.query('SELECT * FROM kategori WHERE id_kategori = ?', [id], function (err, rows) {
        if (err) {
            req.flash('error', err);
            return res.redirect('/kategori');
        }
        if (rows.length === 0) {
            req.flash('error', 'Data tidak ditemukan');
            return res.redirect('/kategori');
        }
        res.render('kategori/edit', { kategori: rows[0] });
    });
});

// handle edit submission
router.post('/edit/:id', function (req, res, next) {
    var id = req.params.id;
    var nama = req.body.nama_kategori;
    connection.query(
        'UPDATE kategori SET nama_kategori = ? WHERE id_kategori = ?',
        [nama, id],
        function (err, result) {
            if (err) {
                req.flash('error', err);
                return res.redirect('/kategori');
            }
            req.flash('success', 'Kategori berhasil diperbarui');
            res.redirect('/kategori');
        }
    );
});

// delete record
router.get('/delete/:id', function (req, res, next) {
    var id = req.params.id;
    connection.query('DELETE FROM kategori WHERE id_kategori = ?', [id], function (err, result) {
        if (err) {
            req.flash('error', err);
            return res.redirect('/kategori');
        }
        req.flash('success', 'Kategori berhasil dihapus');
        res.redirect('/kategori');
    });
});

module.exports = router;