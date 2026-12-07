import { HttpErrorResponse } from "@angular/common/http";
import { ErrorResponse } from "../models/error-response.model";

export function toErrorMessage(error: HttpErrorResponse): string {
    if (error.status === 0) {
        return 'Cannot reach the server. Is the backend running?';
    }
    const body = error.error as ErrorResponse | null;

    return body?.message ?? 'Something went wrong. Please try again.';

}
