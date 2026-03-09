var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('kip-k', {
     title: 'KIP-K katanya' ,
    pres: 'PRABOWO NGASIH KIP-K katanya'
    });
});

module.exports = router;