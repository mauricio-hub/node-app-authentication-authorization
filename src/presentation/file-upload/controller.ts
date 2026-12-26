import { Request, Response } from "express";
import { CreateCategoryDto, CustomError } from "../../domain";
import { CategoryService } from "../services/category.service";
import { PaginationDto } from "../../domain/dtos/shared/pagination.dto";
import { FileUploadService } from "../services/file-upload.service";
import { error } from "console";
import fileUpload, { UploadedFile } from "express-fileupload";

export class FileUploadController {

    constructor(
        private readonly fileUploadService: FileUploadService,
    ) { }

    private handleError = (error: unknown, res: Response) => {
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({
                error: error.message
            });
        }

        return res.status(500).json({
            error: 'Internal server error'
        });
    }



    uploadFile = async (req: Request, res: Response) => {
          
        const type = req.params.type;
  
        const file = res.locals.files[0] as UploadedFile;

        this.fileUploadService.uploadSingle(file,`uploads/${type}`)
        .then(uploaded => res.json(uploaded))
        .catch((error) => {
            console.log('error single',error)
            this.handleError(error, res);
        });
        

    }


    uploadMultipleFiles = async (req: Request, res: Response) => {
        
        const type = req.params.type;
       

       
     
        const files = res.locals.files as UploadedFile[];

        this.fileUploadService.uploadMultiple(files,`uploads/${type}`)
        .then(uploaded => res.json(uploaded))
        .catch((error) => {
            console.log('error multiple',error)
            this.handleError(error, res);
        });
        
    };

}
