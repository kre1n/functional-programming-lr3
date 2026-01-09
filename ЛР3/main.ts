// Функция для фильтрации чисел, кратных заданному числу
function filterMultiples(numbers: number[], divisor: number): number[] {
    return numbers.filter(num => num % divisor === 0);
}

// Функция для объединения строк с разделителем
function joinStrings(strings: string[], separator: string): string {
    return strings.join(separator);
}

// Обобщенная функция для сортировки массива объектов по свойству
function sortByProperty<T>(objects: T[], property: keyof T): T[] {
    return [...objects].sort((a, b) => {
        if (a[property] < b[property]) return -1;
        if (a[property] > b[property]) return 1;
        return 0;
    });
}

// Функция высшего порядка для логирования
function withLogging<T extends (...args: any[]) => any>(fn: T): T {
    return ((...args: Parameters<T>): ReturnType<T> => {
        console.log(`Вызов функции ${fn.name} с аргументами:`, JSON.stringify(args));
        const result = fn(...args);
        console.log(`Функция ${fn.name} вернула:`, JSON.stringify(result));
        return result;
    }) as T;
}

// Обобщенная версия функции фильтрации
function filterArray<T>(array: T[], predicate: (item: T) => boolean): T[] {
    return array.filter(predicate);
}

// Обобщенная версия функции join (для массивов любого типа)
function joinArray<T>(array: T[], separator: string): string {
    return array.map(item => String(item)).join(separator);
}

// Функция с примерами
function main() {
    console.log("Примеры использования функций");

    // Пример 1: Фильтрация чисел
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const multiplesOf3 = filterMultiples(numbers, 3);
    console.log("Числа, кратные 3:", JSON.stringify(multiplesOf3));

    // Пример 2: Объединение строк
    const fruits = ["mango", "coconut", "banana"];
    const fruitString = joinStrings(fruits, ", ");
    console.log("Фрукты:", fruitString);

    // Пример 3: Сортировка объектов
    interface Person {
        name: string;
        age: number;
    }

    const people: Person[] = [
        { name: "Svyat", age: 20 },
        { name: "Salim", age: 19 },
        { name: "Salim's wife", age: 5 },
        { name: "", age: 40 },
        { name: "Sam", age: 0}
    ];

    const sortedByAge = sortByProperty(people, "age");
    console.log("Люди, отсортированные по возрасту:", JSON.stringify(sortedByAge));

    const sortedByName = sortByProperty(people, "name");
    console.log("Люди, отсортированные по имени:", JSON.stringify(sortedByName));

    // Пример 4: Использование функции с логированием
    console.log("\nЛогирование вызова функции");
    const loggedFilter = withLogging(filterMultiples);
    const result = loggedFilter([1, 2, 3, 4, 5, 6], 2);
    console.log("Результат с логированием:", JSON.stringify(result));

    console.log("\nПримеры обобщенных функций");

    // Обобщенная фильтрация
    const evenNumbers = filterArray(numbers, num => num % 2 === 0);
    console.log("Четные числа:", JSON.stringify(evenNumbers));

    const longFruits = filterArray(fruits, fruit => fruit.length > 5);
    console.log("Фрукты с длиной > 5:", JSON.stringify(longFruits));

    // Обобщенное объединение
    const numberString = joinArray(numbers, " ʕ ᵔᴥᵔ ʔ ");
    console.log("Числа как строка:", numberString);

    // Тестирование чистоты функций
    console.log("\nТестирование чистоты функций");

    const originalArray = [1, 2, 3, 4, 5];
    const filtered = filterMultiples(originalArray, 2);
    console.log("Исходный массив:", JSON.stringify(originalArray));
    console.log("Отфильтрованный массив:", JSON.stringify(filtered));
    console.log("Исходный массив не изменился:", originalArray !== filtered);
}

main();