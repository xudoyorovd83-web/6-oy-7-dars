function sumArray(arr: number[]): number {
        let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }

    return sum;  
}

function stringLengths(arr: string[]): number[] {
     let result: number[] = [];

    for (let i = 0; i < arr.length; i++) {
        result.push(arr[i].length);
    }

    return result;   
}

function tupleToObject(arr: [string, number, string]): {name: string,
age: number, job: string} {
  
    const [name, age, job] = arr;

    return { name, age, job };
      
}
type Car = { make: string; model: string; year: number };

function getCarModels(cars: Car[]): string[] {
     return cars.map(car => car.model);   
}
type Book = { title: string; author: string; pages: number };

function addBook(books: Book[], newBook: Book): string[] {
       const updatedBooks = [...books, newBook];
    return updatedBooks.map(book => book.title);
}


function checkValue(valeu: string | number): number {
          if (typeof valeu == "string") {
        return valeu.length;
    } else {
        return valeu * 2;
    }
}