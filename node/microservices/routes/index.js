let express = require('express');
let router = express.Router();

let Mongoose = require('mongoose').Mongoose;
let Schema = require('mongoose').Schema;

let oldMong = new Mongoose();
oldMong.connect('mongodb://127.0.0.1:27017/db');

let photoSchema = new Schema({
  photoId: String,
  title: String,
  image: String,
  address: String,
  description: String
}, { collection: 'photos' });

let photo = oldMong.model('photos', photoSchema);

router.get('/', async function (req, res, next) {
  const photos = await getPhotos();
  res.render('index');
});

router.post('/getphotos', async function (req, res, next) {
  const photos = await getPhotos();
  res.json(photos);
});

async function getPhotos() {
  data = await photo.find().lean();
  return { photos: data };
}

router.post('/savePhoto', async function (req, res, next) {
  const photos = await savePhoto(req.body);
  res.json(photos);
});

async function savePhoto(thePhoto) {
  console.log('thePhoto: ' + thePhoto);
  await photo.create(thePhoto,
    function (err, res) {
      if (err) {
        console.log('Could not insert new ')
        return { savePhotoResponse: "fail" };
      }
    }
  )
  return { savePhotoResponse: "success" };
}

module.exports = router;