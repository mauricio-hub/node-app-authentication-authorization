import { UploadedFile } from "express-fileupload";
import fs from 'fs'
import path from "path";
import { Uuidv4 } from "../../config";


export class FileUploadService {
    constructor(private readonly uuid = Uuidv4.v4) {}

    //confirma si el folder path existe
    private checkFolder(folderPath: string) {
        if (!fs.existsSync(folderPath)) {
            fs.mkdirSync(folderPath)
        }
    }

    async uploadSingle(
        file: UploadedFile,
        folder: string = "uploads",
        validationExtention: string[] = ['png', 'jpg', 'jpeg', 'gif']

    ) {

        try {
            const fileExtension = file.mimetype.split('/').at(1);

            if (!fileExtension || !validationExtention.includes(fileExtension)) {
                throw new Error(`Invalid file extension. Allowed extensions: ${validationExtention.join(', ')}`);
            }

            const destination = path.resolve(__dirname, '../../../', folder)

            this.checkFolder(destination)

            const fileName = `${this.uuid()}.${fileExtension}`;

            await file.mv(`${destination}/${fileName}`);
            
            return {
                fileName,
                filePath: `${folder}/${fileName}`
            }

        } catch (error) {
            throw new Error("Error upload single file");
        }

    }

    uploadMultiple(
        file: any[],
        folder: string = "uploads",
        validationExtention: string[] = ['png', 'jpg', 'jpeg', 'gif']
    ) {

    }
}
