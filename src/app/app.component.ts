import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  
  nombre = 'Mary';
  constructor () {
    /*metodo del sistema*/
    setInterval(()=> this.nombre = 'Dr.Octopus', 4000 );

    setInterval(()=> this.deshabilitado = false, 5000 );
  }
  /*metodo de nosotros*/
  getSuma(numero1:number, numero2:number){
    return numero1 + numero2;
  } 


  textoPlaceholder = 'Escribe tu nombre completo';
  deshabilitado = true;
  imgSrc = "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcT1CHU89JJjZAqF7jfzJTCQAjcoQ81bg03VDWnHN02T5W8AalRL0Qp_Dm3GDJ_hL-XQs8oir2Wn_d5L2EhvhQTMfE_3JbHioUOrQsI6Lg";
  

  texto = 'Event binding';
  cambiarTexto ():void {
    this.texto = 'proximo tema two way binding'
  }
  

  texto2 = '';
  listaEstudiantes: any[] = [
    {nombre:'Tomas Gonzales', estado:'Promocionado'},
    {nombre:'Lucas Perez', estado:'Regular'},
    {nombre:'Juan Garcia', estado:'Libre'},
    {nombre:'Maria de la Luz', estado:'Libre'},
    {nombre:'Ana', estado:'Regular'},
    {nombre:'Pedro', estado:'Promocionado'},
    {nombre:'Soledad', estado:'Libre'},
  ];
  mostrar = true;
  toogle(): void{
    this.mostrar = !this.mostrar;
  }
  
}
