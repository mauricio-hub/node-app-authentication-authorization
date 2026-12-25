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
        const files = req.files

        if (!req.files || Object.keys(req.files).length === 0) {
            return res.status(400).json({ error: 'No files were selected' })
        }

        const file = req.files.file as fileUpload.UploadedFile;

        this.fileUploadService.uploadSingle(file)
        .then(uploaded => res.json(uploaded))
        .catch((error) => {
            this.handleError(error, res);
        });
        

    }


    uploadMultipleFiles = async (req: Request, res: Response) => {

        res.json('upload multiple files')
    };

}