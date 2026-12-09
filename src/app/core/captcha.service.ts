import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

export type CaptchaPurpose = 'login' | 'register';
export interface CaptchaChallenge { id: string; imageSvg: string; expiresUtc: string; }

@Injectable({ providedIn: 'root' })
export class CaptchaService {
  private readonly api = `${environment.apiBaseUrl}/api/captcha`;
  constructor(private http: HttpClient) {}

  createChallenge(purpose: CaptchaPurpose): Observable<CaptchaChallenge> {
    return this.http.get<CaptchaChallenge>(`${this.api}/challenge`, { params: { purpose } });
  }
}
