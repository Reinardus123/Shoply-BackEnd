import multer from "multer";
import path from "path";


const storage = multer.diskStorage({

    destination: function(req, file, cb){
        cb(null, "src/categoryuploads/");
    },

    filename: function(req, file, cb){

        const ext = path.extname(file.originalname)

        cb(null, Date.now() + ext);
    }
});

const categoryupload = multer({
    storage
});

export default categoryupload;