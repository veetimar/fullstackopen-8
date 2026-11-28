import { useState } from 'react'
import { useQuery } from '@apollo/client/react'
import { ALL_BOOKS } from '../queries'

const Books = (props) => {
  const [genre, setGenre] = useState('')
  const result = useQuery(ALL_BOOKS)
  const showResult = useQuery(ALL_BOOKS, {
    variables: { genre }
  })

  if (!props.show) {
    return null
  }

  if (result.loading || showResult.loading) {
    return <div>loading...</div>
  }

  const books = result.data.allBooks
  const booksToShow = showResult.data.allBooks

  const genres = []
  for (let book of books) {
    for (let genre of book.genres) {
      if (!genres.includes(genre)) {
        genres.push(genre)
      }
    }
  }


  const style={'borderBottom': 'double'}

  return (
    <div>
      <h2>books</h2>
      {genre && <p>in genre <b>{genre}</b></p>}
      <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>published</th>
          </tr>
          {booksToShow.map((b) => (
            <tr key={b.id}>
              <td>{b.title}</td>
              <td>{b.author.name}</td>
              <td>{b.published}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        {genres.map(g => (
          <button key={g} onClick={() => setGenre(g)} style={genre === g ? style : null}>{g}</button>
        ))}
        <button onClick={() => setGenre('')} style={!genre ? style : null}>all genres</button>
      </div>
    </div>
  )
}

export default Books
