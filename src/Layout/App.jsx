import { useEffect, useReducer, useState } from 'react'
import './App.css'
import {useDebounce} from 'react-use'
import {CircleLoader} from 'react-spinners'
import Card from './Card'
import {FaSearch} from 'react-icons/fa'
function App({film}) {

  const [MoviesList,setMoviesList] = useState([])
  const [isLoading,setIsLoading] = useState(false)
  const [error,setError] = useState('')
  const [search,setSearch] = useState()
  const [DebounceSearch,setDebounceSearch]= useState()
  
  useDebounce(()=>{
    setDebounceSearch(search)
  },500,[search])

  const Fetch = async(search="")=>{
    try{

      setIsLoading(true)
      const response = search ? await fetch(`https://api.sampleapis.com/movies/${film}/?title=${search}`) : await fetch('https://api.sampleapis.com/movies/'+film);

      if(response.ok){
        const data = await response.json()
        setMoviesList(data)
      }
      console.log(MoviesList)
    }catch(e){
      setError("Erreur fetching movies :"+e)
      console.log(erreur)

    }finally{
      setIsLoading(false)
    }
  }

    useEffect(()=>{
        Fetch()
    },[])

    useEffect(()=>{
        Fetch(DebounceSearch)
    },[DebounceSearch])
    
return(
  <>
    <header>
      🎬 Welcome to the page official of <span>Movies</span>
      Discover, search and enjoy your favorite movies 🍿  
    Browse our collection and find something new today!

      <div className='search-div'>
        <FaSearch color='gray'/>
        <input placeholder={'Search your film'} type="text" name="" id="input" value={search} onChange={(e)=>setSearch(e.target.value)} />
      </div>
    </header><br />
    <h4 id='h4'>All Movies (type:{film})</h4>

  <section>

      {isLoading && <div><CircleLoader className='loader' size={200} color='white'/></div>}
      {error && <h5 className='erreur'>Erreur in fetching data</h5>}
      
        {MoviesList.length > 0 ? MoviesList.map(movie=>{
          return  <Card key={movie.id} id={movie.id} posterURL={movie.posterURL} title={movie.title}/>

      }):""}  
  </section>
  
  </>
)
}

export default App
