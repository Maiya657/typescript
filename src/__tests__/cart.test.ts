import Cart from "../cart";
import Movie from "../movie";

test('new cart should be empty', () => {
  const cart = new Cart();

  expect(cart.items.length).toBe(0);
})

test('add to cart', () => {
  const cart = new Cart();
  const movie = new Movie(
    1005, 'Мстители', 'The Avengers', 2012, 'CША', 'Avengers Assemble!',
    'фантастика, боевик, фэнтези, приключения', '137 мин. / 02:17',
  )

  cart.add(movie);

  expect(cart.items).toEqual([{
    "id": 1005,
    "country": "CША",
    "englishname": "The Avengers",
    "genre": "фантастика, боевик, фэнтези, приключения",
    "name": "Мстители",
    "slogan": "Avengers Assemble!",
    "time": "137 мин. / 02:17",
    "year": 2012,
    "price": 0,
    "discount": 0,
  }])
})

test('check total amount without discount', () => {
  const cart = new Cart();
  const movie = new Movie(
    1005, 'Мстители', 'The Avengers', 2012, 'CША', 'Avengers Assemble!',
    'фантастика, боевик, фэнтези, приключения', '137 мин. / 02:17', 1000,
  )
  const movie2 = new Movie(
    1006, 'Мстители', 'The Avengers', 2012, 'CША', 'Avengers Assemble!',
    'фантастика, боевик, фэнтези, приключения', '137 мин. / 02:17', 1500,
  )

  cart.add(movie);
  cart.add(movie2);

  expect(cart.items.length).toBe(2);
  expect(cart.totalAmountWithoutDiscount()).toBe(2500);
})

test('check total amount with discount', () => {
  const cart = new Cart();
  const movie = new Movie(
    1005, 'Мстители', 'The Avengers', 2012, 'CША', 'Avengers Assemble!',
    'фантастика, боевик, фэнтези, приключения', '137 мин. / 02:17', 1000,
  )

  cart.add(movie);

  expect(cart.totalAmountWithDiscount(0.2)).toBe(800);
})

test('check total amount with wrong discount', () => {
  const cart = new Cart();
  const movie = new Movie(
    1005, 'Мстители', 'The Avengers', 2012, 'CША', 'Avengers Assemble!',
    'фантастика, боевик, фэнтези, приключения', '137 мин. / 02:17', 1000,
  )

  cart.add(movie);

  expect(cart.totalAmountWithDiscount(2)).toBe(1000);
})

test('delete id item', () => {
  const cart = new Cart();
  const movie = new Movie(
    1005, 'Мстители', 'The Avengers', 2012, 'CША', 'Avengers Assemble!',
    'фантастика, боевик, фэнтези, приключения', '137 мин. / 02:17', 1000,
  )

  cart.add(movie);
  cart.deleteItem(1005)

  expect(cart.items.length).toBe(0);
})