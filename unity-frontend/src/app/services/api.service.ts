import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class ApiService {
    // Note: This already includes /api
    private baseUrl = 'http://127.0.0.1:8000/api';

    constructor(private http: HttpClient) { }

    // --- AUTHENTICATION ---
    login(credentials: any): Observable<any> {
        return this.http.post(`${this.baseUrl}/token/`, credentials);
    }

    private getAuthHeaders(): HttpHeaders {
        const token = localStorage.getItem('access');
        let headers = new HttpHeaders();
        if (token) {
            headers = headers.set('Authorization', `Bearer ${token}`);
        }
        return headers;
    }

    getRequestsByCenter(centerId: string): Observable<any> {
        return this.http.get(`${this.baseUrl}/requests/`, {
            params: { center: centerId }
        });
    }

    getAidRequests(): Observable<any[]> {
        return this.http.get<any[]>(`${this.baseUrl}/requests/`);
    }

    getAidRequestById(id: string): Observable<any> {
        return this.http.get(`${this.baseUrl}/requests/${id}/`);
    }

    createAidRequest(data: any): Observable<any> {
        return this.http.post(`${this.baseUrl}/requests/`, data);
    }

    updateAidRequest(id: string, data: any): Observable<any> {
        return this.http.patch(`${this.baseUrl}/requests/${id}/`, data);
    }

    // --- CENTER METHODS ---

    getCenters(searchTerm: string = '', orderBy: string = ''): Observable<any> {
        let params = new HttpParams();
        if (searchTerm && searchTerm.trim() !== '') {
            params = params.set('search', searchTerm);
        }
        if (orderBy && orderBy.trim() !== '') {
            params = params.set('ordering', orderBy);
        }
        return this.http.get(`${this.baseUrl}/centers/`, { params });
    }

    getCenterById(id: string): Observable<any> {
        return this.http.get(`${this.baseUrl}/centers/${id}/`);
    }

    // --- PROTECTED METHODS ---



    createCenter(formData: FormData): Observable<any> {
        const headers = this.getAuthHeaders();
        return this.http.post(`${this.baseUrl}/centers/`, formData, { headers });
    }

    updateCenter(id: string, data: any): Observable<any> {
        const headers = this.getAuthHeaders();
        return this.http.patch(`${this.baseUrl}/centers/${id}/`, data, { headers });
    }

    deleteCenter(id: string): Observable<any> {
        const headers = this.getAuthHeaders();
        return this.http.delete(`${this.baseUrl}/centers/${id}/`, { headers });
    }


}