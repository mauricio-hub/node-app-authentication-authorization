import { Router } from 'express';
import { AuthMiddleware } from '../middlewares/auth.middlewares';
import { FileUploadController } from './controller';


export class FilesUpLoadRoutes {


  static get routes(): Router {

    const router = Router();

    const controller = new FileUploadController();
    
    
    // Definir las rutas
     router.post('/single/:type',controller.uploadFile);

     router.post('/multiple/:tpye', controller.uploadMultipleFiles);



    return router;
  }


}

