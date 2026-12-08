const fs = require('fs') ;
const path = require('path') ;
const csv = require('csv-parser') ;
const mongoose = require('mongoose'); 

require('dotenv').config() ;


const product = require('../model/productModel') ;


const csvFilePath= path.join('')