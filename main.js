
// EVERY()

console.log("--- EVERY (Барча) ---");

// 1
const allEmailsHaveAt = emails.every(email => email.includes("@"));
console.log(`1. Барча email'ларда "@" борми? -> ${allEmailsHaveAt}`);

// 2
const allCarsNewerThan2010 = cars.every(car => car.year > 2010);
console.log(` Барча машиналар 2010 йилдан кейинми? -> ${allCarsNewerThan2010}`);

// 3
const allOrdersCompleted = orders.every(order => order.status === "completed");
console.log(` Барча буюртмалар тўланганми? -> ${allOrdersCompleted}`);

// 4
const allBooksOver100Pages = books.every(book => book.pages > 100);
console.log(`Барча китоблар 100 саҳифадан ортиқми? -> ${allBooksOver100Pages}`);

// 5
const allWordsLongerThan3 = words.every(word => word.length > 3);
console.log(' Барча сўзлар узунлиги 3 дан каттами? -> ${allWordsLongerThan3}');

console.log("----------------------\n");
 
// FIND() 


console.log(" FIND (Топиш) ");

// 1
const firstStudentOver100 = students.find(student => student.score > 100);
console.log(" 100 баллдан юқори биринчи талаба:", firstStudentOver100 ? firstStudentOver100.name : "Топилмади");

// 2
const findTashkent = cities.find(city => city.toLowerCase() === "tashkent");
console.log(" \"Toshkent\" шаҳри топилди:", findTashkent || "Топилмади");

// 3
const firstBlackCar = cars.find(car => car.color === "black");
console.log(" Биринчи қора машина:", firstBlackCar ? firstBlackCar.model : "Топилмади");

// 4
const firstPendingOrder = orders.find(order => order.status === "pending");
console.log("Биринчи 'pending' буюртма ID:", firstPendingOrder ? firstPendingOrder.id : "Топилмади");

// 5.
const firstTaskNotDone = tasks.find(task => task.done === false);
console.log("Биринчи тугалланмаган вазифа ('done: false'):", firstTaskNotDone ? firstTaskNotDone.text : "Топилмади");

console.log("----------------------\n");


// MAP() 

console.log(" MAP (Хариталаш) ");

// 1
const studentNames = students.map(student => student.name);
console.log(" Талаба исмлари:", studentNames);

// 2
const productPrices = products.map(product => product.price);
console.log(" Маҳсулот нархлари:", productPrices);

// 3
const userFullNames = users.map(user => ({
    id: user.id,
    fullName: `${user.name} ${user.surname}`
}));
console.log("Тўлиқ исмлар:", userFullNames);

// 4
const squaredNumbers = [1, 2, 3, 4, 5].map(num => num * num);
console.log(" Квадрат сонлар:", squaredNumbers);

// 5
const orderTotals = orders.map(order => order.count * order.price);
console.log(" Буюртма умумий суммалари:", orderTotals);

// 6
const carDescriptions = cars.map(car => `${car.model} (${car.year})`);
console.log(" Машина тавсифлари:", carDescriptions);

// 7
const wordLengths = words.map(word => word.length);
console.log(" Сўз узунликлари:", wordLengths);

// 8
const pricesInUSD = productPrices.map(price => (price / 10000).toFixed(2) + " $"); 
console.log(" Доллардаги нархлар:", pricesInUSD);

// 9
const bookTitlesWithYear = books.map(book => `${book.title} (${book.year})`);
console.log(" Китоб номлари ва йиллари:", bookTitlesWithYear);
// 10
const userIds = users.map(user => user.id);
console.log(" Фойдаланувчи ID'лари:", userIds);

console.log("----------------------\n");


// FILTER()

console.log(" FILTER (Филтрлаш)");

// 1
const highAchievers = students.filter(student => student.score >= 80);
console.log(" 80+ балл олган талабалар:", highAchievers.map(s => s.name));

// 2
const affordableProducts = products.filter(product => product.price < 100000);
console.log(" 100 минг паст нархли маҳсулотлар:", affordableProducts.map(p => p.name));

// 3
const minors = users.filter(user => user.age < 18);
console.log(" 18 ёшдан кичик фойдаланувчилар:", minors.map(u => u.name));

// 4
const incompleteTasks = tasks.filter(task => task.done === false);
console.log(" Тугалланмаган вазифалар:", incompleteTasks.map(t => t.text));

// 5
const longWords = words.filter(word => word.length > 5);
console.log(" Узунлиги 5 дан катта сўзлар:", longWords);

// 6
const newCars = cars.filter(car => car.year > 2015);
console.log(" 2015 йилдан кейинги машиналар:", newCars.map(c => c.model));

// 7
const nonPositiveTemps = temperatures.filter(temp => temp <= 0);
console.log(" 0 ва ундан паст ҳароратлар:", nonPositiveTemps);

// 8.
const oldBooks = books.filter(book => book.year < 2000);
console.log(" Эски китоблар (2000 йилдан олдин):", oldBooks.map(b => b.title));

// 9
const bigOrders = orders.filter(order => (order.count * order.price) > 1000000);
console.log(" 1 млн дан юқори суммали буюртма ID'лари:", bigOrders.map(o => o.id));

// 10
const gmailUsers = users.filter(user => user.email.includes("@gmail.com"));
console.log(" Gmail фойдаланувчилари:", gmailUsers.map(u => u.name));

console.log("----------------------\n");


// FINDINDEX() 

console.log("--- FINDINDEX (Индексни топиш) ---");

// 1
const urgentTaskIndex = tasks.findIndex(task => task.priority === "urgent");
console.log(` "Urgent" вазифа индекси: ${urgentTaskIndex}`);

// 2
const book2020Index = books.findIndex(book => book.year === 2020);
console.log(` 2020-йилдаги китоб индекси: ${book2020Index}`);

// 3
const shortModelCarIndex = cars.findIndex(car => car.model.length === 3);
console.log(` Модели 3 ҳарфли машина индекси: ${shortModelCarIndex}`); 

// 4
const highValueOrderIndex = orders.findIndex(order => (order.count * order.price) > 1000000);
console.log(` Суммаси 1 млн дан юқори буюртма индекси: ${highValueOrderIndex}`);
// 5
const invalidEmailIndex = emails.findIndex(email => !email.includes("@"));
console.log(`"@" белгиси йўқ email индекси: ${invalidEmailIndex}`);

console.log("----------------------\n");


// FOREACH() - 

console.log(" FOREACH (Ҳар бири учун)");

// 1
console.log("1. Талаба исмлари (forEach):");
students.forEach(student => console.log(`- ${student.name}`));

// 2
const newPricesList = [];
console.log("2. 10% қўшилган нархлар (prices массиви йўқ, products.price'дан фойдаланамиз):");
products.forEach(product => {
    const newPrice = product.price * 1.10;
    newPricesList.push(newPrice);
    console.log(`- ${product.name}: ${product.price} -> ${newPrice.toFixed(0)}`);
});

// 3
users.forEach(user => {
    user.isOnline = false;
});
console.log(" users'га isOnline: false қўшилди (Натижа: users[0].isOnline ->", users[0].isOnline, ")");

// 4
let posCount = 0;
let negCount = 0;
let zeroCount = 0;
numbers.forEach(num => {
    if (num > 0) posCount++;
    else if (num < 0) negCount++;
    else zeroCount++;
});
console.log(` Сонлар: Мусбат: ${posCount}, Манфий: ${negCount}, Ноль: ${zeroCount}`);

// 5
books.forEach(book => {
    book.available = true;
});
console.log("5. books'га available: true қўшилди (Натижа: books[0].available ->", books[0].available, ")");

// 6
console.log("6. Машина номлари:");
cars.forEach(car => console.log(`- Car: ${car.model}`));

// 7
const discountedPrices = [];
products.forEach(product => {
    const discounted = product.price * 0.90; 
    discountedPrices.push(discounted);
});
console.log("7. 10% чегирмали нархлар:", discountedPrices);

// 8
let doneTaskCount = 0;
tasks.forEach(task => {
    if (task.done) {
        doneTaskCount++;
    }
});
console.log(`Тугалланган вазифалар сони (done: true): ${doneTaskCount}`);

// 9
console.log("9. Шаҳарлар номлари бош ҳарф билан:");
cities.forEach(city => {
    const capitalized = city.charAt(0).toUpperCase() + city.slice(1);
    console.log(`- ${capitalized}`);
});

// 10
console.log(" Ҳароратлар '°C' билан:");
temperatures.forEach(temp => console.log(`- ${temp}°C`));

console.log("----------------------\n");
