import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { FotoService } from '../../shared/foto/foto.service';

@Component({
  selector: 'app-foto-album-menu',
  templateUrl: './foto-album-menu.component.html',
  styleUrls: ['./foto-album-menu.component.css'],
  standalone: true,
  imports: [RouterLink, RouterLinkActive, AsyncPipe]
})
export class FotoAlbumMenuComponent {
  private fotoService = inject(FotoService);
  albums = this.fotoService.getAlbumList();
}
