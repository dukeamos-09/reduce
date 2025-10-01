const prices = [45.89, 70.80, 15.23, 9.99]

//let total = 0;

//for(price of prices){
//  total += price
//} console.log(total)

totalPrice = prices.reduce((total, price) => total + price )

minPrice = prices.reduce((min, price) => {
  if(price < min) {
    return price
  } return min
} )


maxPrice = prices.reduce((max, price) => {

  if(price > max) {

    return price

  } return max

} )


const movies = [
  {
    title: 'pilgrim',
    score: 89,
    year: 1810
  },
  {
    title: 'progress',

    score: 85,

    year: 1933
  },
  {
    title: 'jingle',

    score: 69,

    year: 1945
  },
  {
    title: 'passion',

    score: 80,

    year: 1950
  }
]


topRatedMovies = movies.reduce((bestMovie, curMovie) => {

  if(curMovie.score > bestMovie.score) {

    return curMovie

  } return bestMovie

} )