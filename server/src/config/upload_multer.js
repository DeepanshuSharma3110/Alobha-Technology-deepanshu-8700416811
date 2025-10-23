import multer from 'multer';


const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/gif',
    'image/webp',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // docx
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // xlsx
    'audio/mpeg',
    'audio/wav',
    'audio/mp3',
    'audio/ogg',
    'audio/flac',
    'text/plain'
  ];

  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else if (file.mimetype.startsWith('video/')) {
    cb(new Error('Video files are not allowed!'), false);
  } else {
    cb(new Error('File type not supported!'), false);
  }
};

// Optional: max file size (e.g., 20 MB)
const limits = { fileSize: 20 * 1024 * 1024 };

const upload = multer({ storage, fileFilter, limits });


// upload.single('file')
// upload.array('files', 10)

export default upload;
