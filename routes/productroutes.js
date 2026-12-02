const express = require('express');
const auth = require('../middleware/authentication')
const accessroles = require('../middleware/authorization')

const {
    createproduct,
    bulkproducts,
    fetchallproducts,
    fetchproduct,
    updateproduct,
    deleteproduct
} = require('../controllers/productcontroller');

const router = express.Router();

router.post('/products',auth,accessroles("seller","admin"),createproduct);
router.post('/bulkproducts',auth,accessroles("seller","admin"),bulkproducts);
router.get('/products',auth, fetchallproducts);
router.get('/product',auth, fetchproduct);
router.patch('/product/:id',auth,accessroles("seller","admin"), updateproduct);
router.delete('/product/:id',auth,accessroles("seller","admin"), deleteproduct);

module.exports = router;
