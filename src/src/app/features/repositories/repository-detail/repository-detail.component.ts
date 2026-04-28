import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { Repository } from '../models/repository.model';
import { RepositoriesService } from '../services/repositories.service';

@Component({
  selector: 'app-repository-detail',
  templateUrl: './repository-detail.component.html'
})
export class RepositoryDetailComponent implements OnInit {
  repository?: Repository;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly repositoriesService: RepositoriesService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const repositoryId = idParam ? Number(idParam) : NaN;

    if (Number.isNaN(repositoryId)) {
      this.repository = undefined;
      return;
    }

    this.repositoriesService.getRepositoryById(repositoryId).subscribe((repository: Repository | undefined) => {
      this.repository = repository;
    });
  }
}
