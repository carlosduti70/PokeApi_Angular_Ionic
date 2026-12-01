import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonSpinner, IonList, IonItem, IonThumbnail, IonLabel, IonBackButton, IonButtons, IonProgressBar, IonCard, IonCol, IonRow, IonGrid, IonBadge } from '@ionic/angular';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PokeService } from '../../services/poke/poke.service';
import { PokemonDetail } from '../../models/pokemon';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.page.html',
  styleUrls: ['./detail.page.scss'],
  imports: [CommonModule, IonHeader, IonToolbar, IonButtons, IonBackButton, IonProgressBar, IonCard, IonCol, IonRow, IonGrid, IonBadge, IonSpinner, IonContent, IonTitle],
})
export class DetailPage implements OnInit {
  pokemon: PokemonDetail | null = null;
  loading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private pokeService: PokeService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    // Capturamos el parámetro 'id' que viene en la ruta
    const pokemonId = this.route.snapshot.paramMap.get('id');

    if (pokemonId) {
      this.pokeService.getPokemonDetail(pokemonId).subscribe({
        next: (data) => {
          this.pokemon = data;
          this.loading = false;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Error al cargar el detalle:', err);
          this.loading = false;
          this.cdr.detectChanges();
        }
      });
    }
  }
}
