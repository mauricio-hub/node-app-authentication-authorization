

export class FileUploadService {
    constructor() {

    }
    //confirma si el folder path existe
    private checkFolder(folderPath: string) {
        throw new Error('Not implemented')
    }

    uploadSingle(
        file: any,
        folder: string = "uploads",
        validationExtention: string[] = ['png', 'jpg', 'jpeg', 'gif']

    ) {

    }

    uploadMultiple(
        file: any[],
        folder: string = "uploads",
        validationExtention: string[] = ['png', 'jpg', 'jpeg', 'gif']
    ) {

    }
}