import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgClass, NgFor, NgIf, DecimalPipe } from '@angular/common';
import { Etudiant } from '../../models/etudiant';

@Component({
  selector: 'app-carte-etudiant',
  standalone: true,
  imports: [NgClass, NgFor, NgIf, DecimalPipe],
  templateUrl: './carte-etudiant.html',
  styleUrl: './carte-etudiant.css',
})
export class CarteEtudiant {
  @Input() etudiant!: Etudiant;
  @Input() moyenne: number = 0;
  @Output() suppression = new EventEmitter<number>();

  onSupprimer(): void {
    this.suppression.emit(this.etudiant.id);
  }

  getClassesCarte(): object {
    return {
      'carte-echec': this.moyenne < 10,
      'carte-passable': this.moyenne >= 10 && this.moyenne < 14,
      'carte-reussite': this.moyenne >= 14,
    };
  }
}