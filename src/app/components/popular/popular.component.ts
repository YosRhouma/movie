import { Component } from '@angular/core';
import { MovieService } from 'src/app/services/movies.service';

@Component({
  selector: 'app-popular',
  templateUrl: './popular.component.html',
  styleUrls: ['./popular.component.css']
})
export class PopularComponent {
  movies :any
constructor(private movieSservice:MovieService){
  this.movieSservice.getPopularMovies().subscribe(
    (res)=>{
      console.log(res);
     this.movies=res.results 
    },
    (err)=>{
      console.log(err);
      
    }
  )
}


}
