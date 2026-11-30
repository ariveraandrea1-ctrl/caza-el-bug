// Traducción al inglés de los retos de la lista NUEVOS.
// Cambia solo los textos visibles de cada pantalla; el diseño se comparte con
// la versión en español. Los precios se dejan en pesos colombianos (COP).
// Los bugs de ortografía se adaptan para que también sean errores en inglés.

const DIAS = { "Lun": "Mon", "Mar": "Tue", "Mié": "Wed", "Vie": "Fri", "Sáb": "Sat", "Dom": "Sun" };

const EN = {
  sabor: {
    what: "A lunch and dessert app",
    desc: "An app to order the lunch of the day and desserts for delivery. It shows the menu with prices and how long your order takes. Prices in Colombian pesos.",
    t: { "Menú de hoy": "Today's menu", "Almuerzo del día": "Lunch of the day", "Frijoles, arroz, carne y tajadas": "Beans, rice, beef and fried plantain", "Jugo natural": "Fresh juice", "Combo almuerzo + jugo": "Lunch + juice combo", "¡Ahorra pidiendo el combo!": "Save with the combo!", "Postres": "Desserts", "Cheesecake de maracuyá": "Passion fruit cheesecake", "Sin gluten · base de galleta de trigo": "Gluten-free · wheat cookie crust", "Tu domicilio llega en": "Your delivery arrives in", "Hacer pedido": "Place order" },
    bugs: { foto: ["The dessert photo is upside down", "The brownie picture is flipped."], combo: ["The combo costs more than buying separately", "Lunch at $16,000 plus juice at $4,000 is $20,000, but the combo costs $22,000."], gluten: ["'Gluten-free' dessert made with cookies", "The cheesecake says 'gluten-free', but its crust is a wheat cookie."], llega: ["Delivery arrives in -15 minutes", "A negative delivery time: the order would arrive before you place it."] }
  },
  glow: {
    what: "A makeup store",
    desc: "An online makeup store. It shows reviews, the shades of each product and how much shipping costs. Prices in Colombian pesos.",
    t: { "Base líquida Satín": "Satin liquid foundation", "“Me encantó, dura todo el día”": "“Loved it, lasts all day”", "Tono": "Shade", "Canela": "Cinnamon", "Arena": "Sand", "También te puede gustar": "You may also like", "Labial Rubí · $38.000": "Ruby lipstick · $38,000", "Envío": "Shipping", "Envío gratis en compras desde $100.000": "Free shipping on orders over $100,000", "Pagar": "Pay" },
    bugs: { resena: ["A 6 out of 5 star review", "The top rating is 5, but the review shows 6 stars."], tonos: ["Two different shades with the same name", "Two foundations of different colors are both called 'Cinnamon'."], labial: ["The color swatch spills out of its circle", "The lipstick color overflows its circle and covers the name."], envio: ["Charges shipping when it should be free", "It says 'free shipping over $100,000', but charges shipping on a $120,000 order."] }
  },
  fitpro: {
    what: "A workout app",
    desc: "A gym app. It shows your training week, your progress toward your goal and today's routine with its rest times.",
    t: Object.assign({}, DIAS, { "Tu semana": "Your week", "Meta semanal: 120%": "Weekly goal: 120%", "Hoy: pierna": "Today: legs", "Sentadillas": "Squats", "Zancadas": "Lunges", "Descanso entre series": "Rest between sets", "30 horas": "30 hours", "Calorías quemadas ayer": "Calories burned yesterday", "Empezar rutina": "Start workout" }),
    bugs: { semana: ["Monday shows up twice", "The week reads Monday, Tuesday, Wednesday, Monday, Friday..."], barra: ["The progress bar runs off the screen", "It's at 120% and spills past the edge."], descanso: ["30 hours of rest between sets", "It should be seconds, not hours."], cal: ["Negative calories burned", "A workout can't burn -250 kcal."] }
  },
  cinemax: {
    what: "A movies and series app",
    desc: "An app to watch movies and series. It lets you pick up where you left off and organizes the catalog by category.",
    t: { "Seguir viendo": "Continue watching", "La Casa del Lago": "The Lake House", "La Casa del Lago · Suspenso · 2 h 75 min": "The Lake House · Thriller · 2 h 75 min", "Para niños": "For kids", "Pollitos al Rescate": "Chicks to the Rescue", "Animada · Todo público": "Animated · All ages", "Noche de Sangre": "Night of Blood", "Terror · +18": "Horror · 18+", "Series nuevas": "New series", "Los Vecinos": "The Neighbors", "Temporada 0 · Episodio 1": "Season 0 · Episode 1" },
    bugs: { barra: ["The 'Continue watching' bar goes past the end", "The red progress line spills out of the thumbnail."], dur: ["A movie that runs '2 h 75 min'", "75 minutes is more than an hour: it should say 3 h 15 min."], infantil: ["An 18+ movie in the kids section", "An adult horror movie shows up under 'For kids'."], temp: ["A series with 'Season 0'", "Seasons start at 1."] }
  },
  lingo: {
    what: "A language learning app",
    desc: "An app to learn languages with short lessons. It tracks your daily streak and tells you if your answer is right.",
    t: { "Curso de inglés": "Spanish course", "Racha: 0 días": "Streak: 0 days", "¡Llevas 5 días seguidos!": "You're on a 5-day streak!", "Lección 3 de 10": "Lesson 3 of 10", "Traduce al español": "Translate into Spanish", "✓ ¡Correcto! Muy bien": "✓ Correct! Well done", "Continuar": "Continue" },
    bugs: { bandera: ["French flag on the Spanish course", "The course icon doesn't match the language."], racha: ["A 0-day streak that says '5 days in a row!'", "The number and the message contradict each other."], progreso: ["Full bar at lesson 3 of 10", "Progress says 3 of 10, but the bar is full."], dog: ["Marks 'gato' as the Spanish for 'dog'", "'Gato' means cat. Dog is 'perro', but the app congratulates you anyway."] }
  },
  galeria: {
    what: "An online art gallery",
    desc: "A gallery to buy paintings. Each artwork shows its artist, the year it was painted, its size and whether it's still available. Prices in Colombian pesos.",
    t: { "Noche en el Valle": "Night in the Valley", "Lucía Restrepo (n. 1950)": "Lucía Restrepo (b. 1950)", "Óleo sobre lienzo, 1889": "Oil on canvas, 1889", "Medidas": "Size", "Precio": "Price", "Vendida": "Sold", "Comprar ahora": "Buy now" },
    bugs: { estirada: ["The painting looks stretched", "The image is squashed sideways: the moon looks like an oval."], anio: ["An 1889 painting by an artist born in 1950", "She would have painted it 61 years before she was born."], medidas: ["A size of '50 x -30 cm'", "A measurement can't be negative."], vendida: ["A 'Sold' painting you can still buy", "It says 'Sold' and the Buy button is still active."] }
  },
  farmavida: {
    what: "An online pharmacy",
    desc: "An online pharmacy. It sells health products, asks for a prescription when a medicine needs one, and applies promotions. Prices in Colombian pesos.",
    t: { "Jarabe para la tos 120 ml": "Cough syrup 120 ml", "Requiere fórmula médica": "Prescription required", "Agregado al carrito sin fórmula ✓": "Added to cart without prescription ✓", "Vence: 03/2025": "Expires: 03/2025", "Agregado al carrito ✓": "Added to cart ✓", "Protector solar x 2 (promo 2x1)": "Sunscreen x 2 (buy 1 get 1 free)", "Precio unitario: $45.000": "Unit price: $45,000", "Pagar": "Pay" },
    bugs: { foto: ["Cough syrup with an ice cream photo", "The picture doesn't match the product."], formula: ["Prescription medicine without a prescription", "It should ask for a prescription before letting you buy it."], vencido: ["Sells an expired product", "It expired in March 2025 and can still be added to the cart."], dosxuno: ["A 'buy 1 get 1 free' deal that charges for both", "With the promo it should be $45,000, not $90,000."] }
  },
  rapidomi: {
    what: "A food delivery app",
    desc: "A food delivery app. It shows your order status, where the courier is on the map, and lets you leave an optional tip. Prices in Colombian pesos.",
    t: { "Tu pedido": "Your order", "Entregado ✓": "Delivered ✓", "Tu repartidor está a 3 km": "Your courier is 3 km away", "Hamburgesa doble": "Double hambuger", "Papas medianas": "Medium fries", "Propina (voluntaria)": "Tip (optional)" },
    bugs: { entregado: ["Says 'Delivered' with the courier 3 km away", "The order can't be delivered if the courier is still far away."], mar: ["The courier is in the middle of the sea", "On the map, the motorbike is on the water."], typo: ["'Hambuger' on the order", "Spelling mistake: it should be 'hamburger'."], propina: ["The tip doesn't allow $0", "It's optional, but the lowest option is $2,000."] }
  },
  urbanrutas: {
    what: "A ride-hailing app",
    desc: "An app to request a ride. It shows the car on the map, how long the driver will take, the fare and the card you'll pay with. Prices in Colombian pesos.",
    t: { "Tu conductor": "Your driver", "Carlos · Sedán gris · KDL 482": "Carlos · Gray sedan · KDL 482", "Llega hace 5 minutos": "Arriving 5 minutes ago", "Distancia": "Distance", "Tarifa estimada": "Estimated fare", "Pagar con": "Pay with", "Tarjeta •••• 4417 · vence 03/24": "Card •••• 4417 · expires 03/24", "Pedir viaje": "Request ride" },
    bugs: { carro: ["The car is on top of a building", "On the map, the car icon sits on a block instead of the street."], llega: ["The driver is 'arriving 5 minutes ago'", "The arrival time is in the past."], tarifa: ["An estimated fare of $0", "An 8 km ride can't cost $0."], tarjeta: ["Lets you pay with an expired card", "The card expired in March 2024 and it's accepted."] }
  },
  clima: {
    what: "A weather app",
    desc: "A weather app. It shows your city's temperature, the sky, the chance of rain and the forecast for the next few days.",
    t: { "Bogotá · lunes": "Bogotá · Monday", "Soleado": "Sunny", "Probabilidad de lluvia": "Chance of rain", "Próximos días": "Next days", "Hoy, lunes": "Today, Monday", "Mañana, domingo": "Tomorrow, Sunday", "Miércoles": "Wednesday" },
    bugs: { temp: ["45 °C in Bogotá", "An impossible temperature for the city, and it doesn't match the forecast."], icono: ["'Sunny' with a rain icon", "The text and the picture don't match."], prob: ["A 130% chance of rain", "A probability can't go over 100%."], manana: ["Tomorrow is 'Sunday' when today is Monday", "Tuesday comes after Monday."] }
  },
  turnos: {
    what: "A doctor's appointment app",
    desc: "An app to book and cancel doctor's appointments. It shows the doctor and only offers times on days that haven't passed yet.",
    t: { "Hoy: sábado 28 de noviembre": "Today: Saturday, November 28", "Dra. Marcela Gómez": "Dr. Marcela Gómez", "Medicina general": "General practice", "Horarios disponibles": "Available times", "Mié 25 nov · 9:00 a. m.": "Wed Nov 25 · 9:00 a.m.", "Mar 1 dic · 2:00 p. m.": "Tue Dec 1 · 2:00 p.m.", "Lun 30 nov · 25:00": "Mon Nov 30 · 25:00", "Tu próxima cita": "Your next appointment", "Jue 3 dic · 10:00 a. m.": "Thu Dec 3 · 10:00 a.m.", "¿Quieres cancelar esta cita?": "Do you want to cancel this appointment?", "Confirmar": "Confirm" },
    bugs: { foto: ["The doctor's photo covers her name", "The picture sits on top of the text."], pasado: ["An available time on a past date", "Today is November 28 and it offers an appointment on the 25th."], hora: ["An appointment at 25:00", "A day only has 24 hours."], cancel: ["The cancel button says 'Confirm'", "The button says the opposite of what it does."] }
  },
  alcancia: {
    what: "A savings goals app",
    desc: "An app to save toward goals. It shows how far along each goal is, schedules automatic deposits and protects your withdrawals. Amounts in Colombian pesos.",
    t: { "Mi meta": "My goal", "Viaje a San Andrés": "Trip to San Andrés", "Llevas $1.200.000 de $1.000.000": "You've saved $1,200,000 of $1,000,000", "Aporte automático": "Automatic deposit", "El 31 de cada mes": "On the 31st of every month", "Retirar todo": "Withdraw all", "Se retira al instante, sin pedir clave": "Withdrawn instantly, no PIN required" },
    bugs: { foto: ["'Trip to San Andrés' with a snowy photo", "San Andrés is a Caribbean island; the picture doesn't match."], barra: ["The bar shows 60% with the goal already passed", "If you've saved more than your goal, it should be full."], aporte: ["Automatic deposit 'on the 31st of every month'", "Several months don't have a 31st."], retirar: ["'Withdraw all' without confirmation", "Withdrawing everything should ask for a PIN or confirmation."] }
  },
  pendientes: {
    what: "A weekly to-do list",
    desc: "A weekly to-do app. You check off what you've done, it counts completed tasks and keeps upcoming tasks apart from overdue ones.",
    t: { "Semana del lunes 1 al domingo 9": "Week of Monday 1 to Sunday 9", "Progreso": "Progress", "0 de 5 completadas": "0 of 5 completed", "Pagar el arriendo": "Pay the rent", "Llamar al banco": "Call the bank", "Comprar el regalo de Sofi": "Buy Sofi's present", "Enviar la hoja de vida": "Send my résumé", "Próximas": "Upcoming", "Cita con el odontólogo": "Dentist appointment", "Venció ayer": "Due yesterday", "Reunión de padres": "Parent-teacher meeting", "Jueves": "Thursday" },
    bugs: { semana: ["The week runs from Monday 1 to Sunday 9", "A nine-day week."], contador: ["Says '0 of 5 completed' with tasks done", "Two tasks are checked and the counter still says 0."], tachada: ["A task is crossed out but not done", "The text is struck through but the box is empty."], vencida: ["An overdue task under 'Upcoming'", "The date has passed, but it shows as a future task."] }
  },
  agenda: {
    what: "A calendar",
    desc: "A calendar app. It shows the days of the month with your events and warns you when two events overlap.",
    t: { "Noviembre 2026": "November 2026", "L": "M", "M": "T", "X": "W", "J": "T", "V": "F", "S": "S", "D": "S", "Cumpleaños de mamá": "Mom's birthday", "Martes 17": "Tuesday 17", "Reunión de equipo": "Team meeting", "3:00 p. m. – 2:00 p. m.": "3:00 p.m. – 2:00 p.m.", "Dentista": "Dentist", "10:00 a. m.": "10:00 a.m.", "Clase de inglés": "Spanish class", "Nuevo evento": "New event" },
    bugs: { dias: ["November with 31 days", "November has 30 days."], evento: ["The event spills out of its box", "'Mom's birthday' covers the next days."], hora: ["An event from 3:00 p.m. to 2:00 p.m.", "It ends before it starts."], cruce: ["Two events at the same time with no warning", "Dentist and Spanish class are both at 10:00 a.m.: it should warn you they overlap."] }
  },
  sonar: {
    what: "A music app",
    desc: "A music app. It shows the song that's playing, its album, how far along it is, how long it lasts and the playlist it's in.",
    t: { "Canción de cuna para Luna": "Lullaby for Luna", "Playlist: Para entrenar a tope": "Playlist: Beast Mode Workout", "Álbum: Sueños (2032)": "Album: Dreams (2032)" },
    bugs: { cuna: ["A lullaby in 'Beast Mode Workout'", "The song has nothing to do with the playlist."], album: ["An album released in 2032", "A date in the future."], tiempo: ["The song lasts 3:45 and is at 4:10", "The time played is longer than the song."], play: ["Play and pause at the same time", "Both icons are drawn on top of each other."] }
  },
  tinta: {
    what: "A tattoo studio",
    desc: "A tattoo studio app. It shows the portfolio, sample designs and a booking form for people 18 and older only.",
    t: { "Portafolio": "Portfolio", "Diseño más pedido": "Most requested design", "Nunca te rrindas": "Never giv up", "Reserva tu cita · solo mayores de 18 años": "Book your appointment · 18+ only", "Edad: 15": "Age: 15", "✓ Válido": "✓ Valid", "Fecha": "Date", "30 de febrero de 2027": "February 30, 2027", "Reservar cita": "Book appointment" },
    bugs: { estirada: ["Stretched portfolio photo", "The rose picture is squashed sideways."], typo: ["A design that says 'Never giv up'", "A tattoo with a spelling mistake, forever."], edad: ["Asks for 18+ and accepts age 15", "The form lets a minor book an appointment."], fecha: ["An appointment on February 30", "That date doesn't exist."] }
  },
  pixel: {
    what: "A video game store",
    desc: "A video game store. It shows the cover, the age rating, discounts and whether a game is free or paid. Prices in Colombian pesos.",
    t: { "SOMBRAS DEL BOSQUE": "SHADOWS OF THE FOREST", "Terror": "Horror", "Para toda la familia": "Fun for the whole family", "Precio": "Price", "Comprar": "Buy", "Carreras · $50.000": "Racing · $50,000", "Descargar gratis": "Free download" },
    bugs: { portada: ["The game cover is cut off", "The title is cut off in the image."], clasif: ["A horror game 'for the whole family'", "The rating doesn't fit the game."], descuento: ["30% discount miscalculated", "30% off $100,000 is $70,000, not $80,000."], gratis: ["Says 'free' and costs $50,000", "The button and the price contradict each other."] }
  },
  match: {
    what: "A dating app",
    desc: "A dating app. It shows the person's profile, how far away they are, whether they're online, and buttons to say yes or no.",
    t: { "Nació en 2010": "Born in 2010", "a -3 km de ti": "-3 km away", "En línea · última vez hace 3 años": "Online · last seen 3 years ago", "Me gusta el café, los perros y bailar salsa los viernes.": "I like coffee, dogs and dancing salsa on Fridays.", "No me gusta": "Nope", "Me gusta": "Like" },
    bugs: { edad: ["She's 28 and was born in 2010", "The age doesn't match the birth year."], km: ["She's '-3 km away'", "A distance can't be negative."], estado: ["'Online' and 'last seen 3 years ago'", "The two statuses contradict each other."], botones: ["'Like' and 'Nope' with the same icon", "Both buttons show a heart."] }
  },
  empleo: {
    what: "A job search app",
    desc: "A job search app. Each opening shows the role, the requirements, the salary range and whether it's still taking applications. Salaries in Colombian pesos.",
    t: { "Analista QA Junior": "QA Analyst (Junior)", "Tecnisoft · Medellín · Híbrido": "Tecnisoft · Medellín · Hybrid", "Requisitos": "Requirements", "8 años de experiencia en pruebas": "8 years of testing experience", "Manejo de Jira y Postman": "Jira and Postman skills", "Salario": "Salary", "Vacante cerrada": "Position closed", "Postularme": "Apply" },
    bugs: { logo: ["The company logo covers the job title", "The picture sits on top of the title."], junior: ["A junior role asking for 8 years of experience", "Junior and 8 years of experience don't go together."], salario: ["Salary 'from $3,000,000 to $2,000,000'", "The minimum is higher than the maximum."], cerrada: ["Lets you apply to a closed position", "It says 'closed' and the Apply button is still active."] }
  },
  patitas: {
    what: "A pet store",
    desc: "A pet store. Each product shows its photo, its price, what size of pet it's for, and when shipping arrives. Prices in Colombian pesos.",
    t: { "Concentrado para perro adulto · bulto de 10 kg": "Adult dog food · 10 kg bag", "Precio": "Price", "Collar ajustable talla S": "Adjustable collar, size S", "Ideal para perros de 40 kg": "Perfect for 40 kg dogs", "Envío": "Shipping", "Hoy, domingo": "Today, Sunday", "Horario de despachos: lunes a sábado": "We ship Monday to Saturday", "Agregar al carrito": "Add to cart" },
    bugs: { foto: ["Dog food with a cat photo", "The picture doesn't match the product."], kilo: ["The price per kilo doesn't add up", "$80,000 for 10 kg is $8,000 per kilo, not $6,000."], collar: ["A size S collar 'for 40 kg dogs'", "A 40 kg dog doesn't wear size S."], envio: ["Shipping today, a Sunday they don't ship", "It promises delivery on a day the store doesn't ship."] }
  },
  parche: {
    what: "A social network",
    desc: "A photo-sharing social network. Each post shows who uploaded it, the caption, the likes and the comments in order.",
    t: { "hace 1 hora": "1 hour ago", "Mi almuerzo de hoy": "My lunch today", "♥ -3 me gusta": "♥ -3 likes", "hace 2 horas": "2 hours ago", "¡Qué belleza!": "So cute!" },
    bugs: { nombre: ["The username covers the photo", "The text sits on top of the picture."], almuerzo: ["A dog photo captioned 'My lunch today'", "The caption has nothing to do with the photo."], likes: ["A post with -3 likes", "Likes can't be negative."], comentario: ["A comment older than the post", "A comment from '2 hours ago' on a photo from '1 hour ago'."] }
  },
  polla: {
    what: "A football prediction app",
    desc: "An app to play football predictions with friends. It shows the matchday games, the results and the league table with points.",
    t: { "Fecha 12": "Matchday 12", "Sábado · 6:00 p. m.": "Saturday · 6:00 p.m.", "Resultado: empate": "Result: draw", "Tabla": "Table", "Equipo": "Team", "G · E · Pts": "W · D · Pts" },
    bugs: { mismo: ["A 'Deportivo Montaña vs. Deportivo Montaña' match", "A team playing against itself."], empate: ["A 3-2 marked as a draw", "With 3-2, someone won."], escudo: ["Stretched crest and cut-off name", "The crest is squashed and the name is cut off."], puntos: ["Unión Llanera's points don't add up", "3 wins and 1 draw is 10 points, not 12."] }
  },
  boleta: {
    what: "An event tickets app",
    desc: "An app to buy concert tickets. It shows the event date, the venue map, the seat you picked and what you'll pay. Prices in Colombian pesos.",
    t: { "Hoy: sábado 28 de noviembre": "Today: Saturday, November 28", "Noche Paisa en concierto": "Noche Paisa live", "Sábado 14 de noviembre · 8:00 p. m.": "Saturday, November 14 · 8:00 p.m.", "Próximo": "Upcoming", "TARIMA": "STAGE", "Tu silla": "Your seat", "Fila F · silla 12": "Row F · seat 12", "La fila F tiene sillas de la 1 a la 10": "Row F has seats 1 to 10", "Boleta": "Ticket", "Cargo por servicio": "Service fee" },
    bugs: { pasado: ["An 'upcoming' concert that already happened", "It was on November 14, today is the 28th, and it's still on sale."], tarima: ["The stage is upside down", "On the venue map, the stage sign is upside down."], silla: ["Seat 12 in a row of 10", "It lets you pick a seat that doesn't exist."], cargo: ["A service fee higher than the ticket", "An $80,000 ticket with a $95,000 fee."] }
  }
};

// Traduce solo los textos visibles: lo que está entre > y <.
// Además cambia el separador de miles: $16.000 pasa a $16,000.
const miles = (t) => t.replace(/\d{1,3}(?:\.\d{3})+(?!\d)/g, (n) => n.replace(/\./g, ","));
const traducirPantalla = (html, textos) =>
  html.replace(/>([^<>]+)</g, (todo, texto) => {
    const limpio = texto.trim();
    const nuevo = limpio in textos ? texto.replace(limpio, textos[limpio]) : texto;
    return ">" + miles(nuevo) + "<";
  });

NUEVOS.forEach((r) => {
  const en = EN[r.id];
  if (!en) return;
  r.what = { es: r.what, en: en.what };
  r.desc = { es: r.desc, en: en.desc };
  r.html = { es: r.html, en: traducirPantalla(r.html, en.t) };
  Object.entries(en.bugs).forEach(([id, textos]) => {
    if (r.bugs[id]) r.bugs[id].en = textos;
  });
});
