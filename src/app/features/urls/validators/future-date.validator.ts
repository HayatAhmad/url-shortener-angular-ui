import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export function futureDateValidator(): ValidatorFn {

    return(control: AbstractControl): ValidationErrors | null => {

        if(!control.value){
            return null;
        }

        const timestamp = new Date(control.value).getTime();

        if(Number.isNaN(timestamp)){
            return { invalidDate: true};
        }

        if(timestamp <= Date.now()){
            return { notFuture: true};
        }

        return null;
    };
}