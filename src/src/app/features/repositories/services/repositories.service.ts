import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

import { environment } from '../../../../../environments/environment';
import { Repository } from '../models/repository.model';

@Injectable({
  providedIn: 'root'
})
export class RepositoriesService {
  constructor(private readonly http: HttpClient) {}

  getRepositories(): Observable<Repository[]> {
    return this.http.get<Repository[]>(environment.repositoriesApiUrl);
  }

  getRepositoryById(id: number): Observable<Repository | undefined> {
    return this.getRepositories().pipe(
      map((repositories: Repository[]) => repositories.find((repository) => repository.id === id))
    );
  }
}
