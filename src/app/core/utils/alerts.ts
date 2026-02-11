 import { Injectable } from '@angular/core';
// import swal  from 'sweetalert2';
// import { TypeAlert } from './constants';
 


 @Injectable({
     providedIn: 'root'
   })
  
 export class Alerts {

    

//     Notificacion(tipoAlert: TypeAlert, message: string, title :string): Promise<any> {
//        const baseConfig = {
//          imageWidth: 85,
//          imageHeight: 85,
//        };
    
//       let swalConfig: any;
    
//        switch (tipoAlert) {
//          case TypeAlert.Confirm:
//            swalConfig = swal.mixin({
//              ...baseConfig,
//              title: 'Confirmación!',
//              html: message,
//              showConfirmButton: true,
//              showCancelButton: false,
//              confirmButtonText: 'SI'
//            });
//            break;
//            case TypeAlert.ConfirmStep:
//              swalConfig = swal.mixin({
//                ...baseConfig,
//                title: title,
//                html: message,
//                showConfirmButton: true,
//                showCancelButton: false,
//                confirmButtonText: 'Continuar',
//              });
//              break;
//          case TypeAlert.Info:
//            swalConfig = swal.mixin({
//              ...baseConfig,
//              title: title,
//              html: message,
//              confirmButtonText: 'ACEPTAR',
//            });
//            break;
//          case TypeAlert.Error:
//            swalConfig = swal.mixin({
//              ...baseConfig,
//              title: 'Error',
//              html: message,
//              confirmButtonText: 'ACEPTAR',
//             });
//            break;
//          case TypeAlert.Success:
//            swalConfig = swal.mixin({
//              ...baseConfig,
//              title: title,
//              html: message,
//              imageUrl: 'assets/icons/success.svg',
//              confirmButtonText: 'ACEPTAR',
//            });
//            break;
   
//        }
//        return swalConfig.fire();
//      }

}