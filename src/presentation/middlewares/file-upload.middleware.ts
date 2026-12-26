import { NextFunction,Request,Response } from "express";


export class FileUploadMiddleware {
    static containFiles(req: Request, res: Response, next: NextFunction) {
            
        
        const file = req.files?.file;
        if (!file || (Array.isArray(file) && file.length === 0)) {
            return res.status(400).json({ error: 'No files were selected' })
        }

        res.locals.files = Array.isArray(file) ? file : [file];
        next();
    }
}
