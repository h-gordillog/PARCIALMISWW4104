import { Component, OnInit } from '@angular/core';

import { Repository } from '../models/repository.model';
import { RepositoriesService } from '../services/repositories.service';

@Component({
  selector: 'app-repository-list',
  templateUrl: './repository-list.component.html'
})
export class RepositoryListComponent implements OnInit {
  repositories: Repository[] = [];
  filteredRepositories: Repository[] = [];
  filterTerm = '';

  constructor(private readonly repositoriesService: RepositoriesService) {}

  ngOnInit(): void {
    this.repositoriesService.getRepositories().subscribe((repositories: Repository[]) => {
      this.repositories = repositories;
      this.applyFilter();
    });
  }

  onFilterChange(value: string): void {
    this.filterTerm = value;
    this.applyFilter();
  }

  getLanguageBadgeClass(language: string): string {
    const normalizedLanguage = language.toLowerCase();

    if (normalizedLanguage === 'typescript' || normalizedLanguage === 'javascript') {
      return 'text-bg-primary';
    }

    if (normalizedLanguage === 'python' || normalizedLanguage === 'go') {
      return 'text-bg-success';
    }

    if (normalizedLanguage === 'java' || normalizedLanguage === 'kotlin' || normalizedLanguage === 'swift') {
      return 'text-bg-warning';
    }

    return 'text-bg-secondary';
  }

  private applyFilter(): void {
    const term = this.filterTerm.trim().toLowerCase();

    if (!term) {
      this.filteredRepositories = this.repositories;
      return;
    }

    this.filteredRepositories = this.repositories.filter((repository) => {
      const searchableText = [repository.name, repository.description, repository.language]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(term);
    });
  }
}
