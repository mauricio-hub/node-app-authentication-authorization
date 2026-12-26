import { Router } from 'express';
import { AuthRoutes } from './auth/routes';
import { CategoryRoutes } from './category/routes';
import { ProductRoutes } from './products/routes';
import { FilesUpLoadRoutes } from './file-upload/route';
import { ImageRoutes } from './images/router';




export class AppRoutes {


  static get routes(): Router {

    const router = Router();

 
    
    // Definir las rutas
    router.use('/api/auth/', AuthRoutes.routes );
    router.use('/api/categories',CategoryRoutes.routes)
    router.use('/api/products',ProductRoutes.routes)


    router.use('/api/upload',FilesUpLoadRoutes.routes)
    router.use('/api/images',ImageRoutes.routes)


    return router;
  }


}

