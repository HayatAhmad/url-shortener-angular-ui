import {
AbstractControl,
ValidationErrors,
ValidatorFn
} from '@angular/forms';

export function urlValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
        if(!control.value){
            return null;
        }

        try{
            const url = new URL(control.value);
            if(url.protocol !== 'http:' &&
                url.protocol !== 'https:'
            ){
                return {invalidUrl:true};
            }

            return null;

        } catch{
            return {invalidUrl:true};
        }
    }
}