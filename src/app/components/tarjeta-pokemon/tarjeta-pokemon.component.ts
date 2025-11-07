import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { Resultado } from 'src/app/interfaces/pokeapi';
import { Pokemon } from 'src/app/interfaces/pokemon';
import { PokemonService } from 'src/app/services/pokemon.service';

@Component({
  selector: 'app-tarjeta-pokemon',
  templateUrl: './tarjeta-pokemon.component.html',
  styleUrls: ['./tarjeta-pokemon.component.scss']
})
export class TarjetaPokemonComponent implements OnChanges{

  constructor(private pokemonService: PokemonService){}

  ngOnChanges(): void {
  this.extraerInformacion()
  }

  @Input() data?:Resultado;
  @Input() seleccionado:boolean = false;
  @Input() fulldata?:Pokemon;
  @Output() clickeado = new EventEmitter<string>();
  id:string = "0";

  extraerInformacion(){
    if(this.data && this.data.url !== ""){
      this.id = this.data.url.substring(34,this.data.url.length-1);
      return
    }
    if(this.fulldata){
      this.id = this.fulldata.species.url.substring(42,this.fulldata.species.url.length-1);
      this.data = {
        name:this.fulldata.species.name,
        url: ""
      }
    }
  }
}
