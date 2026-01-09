var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
// Функция для фильтрации чисел, кратных заданному числу
function filterMultiples(numbers, divisor) {
    return numbers.filter(function (num) { return num % divisor === 0; });
}
// Функция для объединения строк с разделителем
function joinStrings(strings, separator) {
    return strings.join(separator);
}
// Обобщенная функция для сортировки массива объектов по свойству
function sortByProperty(objects, property) {
    return __spreadArray([], objects, true).sort(function (a, b) {
        if (a[property] < b[property])
            return -1;
        if (a[property] > b[property])
            return 1;
        return 0;
    });
}
// Функция высшего порядка для логирования
function withLogging(fn) {
    return (function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
        }
        console.log("\u0412\u044B\u0437\u043E\u0432 \u0444\u0443\u043D\u043A\u0446\u0438\u0438 ".concat(fn.name, " \u0441 \u0430\u0440\u0433\u0443\u043C\u0435\u043D\u0442\u0430\u043C\u0438:"), JSON.stringify(args));
        var result = fn.apply(void 0, args);
        console.log("\u0424\u0443\u043D\u043A\u0446\u0438\u044F ".concat(fn.name, " \u0432\u0435\u0440\u043D\u0443\u043B\u0430:"), JSON.stringify(result));
        return result;
    });
}
// Обобщенная версия функции фильтрации
function filterArray(array, predicate) {
    return array.filter(predicate);
}
// Обобщенная версия функции join (для массивов любого типа)
function joinArray(array, separator) {
    return array.map(function (item) { return String(item); }).join(separator);
}
// Функция с примерами
function main() {
    console.log("Примеры использования функций");
    // Пример 1: Фильтрация чисел
    var numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    var multiplesOf3 = filterMultiples(numbers, 3);
    console.log("Числа, кратные 3:", JSON.stringify(multiplesOf3));
    // Пример 2: Объединение строк
    var fruits = ["mango", "coconut", "banana"];
    var fruitString = joinStrings(fruits, ", ");
    console.log("Фрукты:", fruitString);
    var people = [
        { name: "Svyat", age: 20 },
        { name: "Salim", age: 19 },
        { name: "Salim's wife", age: 5 }
    ];
    var sortedByAge = sortByProperty(people, "age");
    console.log("Люди, отсортированные по возрасту:", JSON.stringify(sortedByAge));
    var sortedByName = sortByProperty(people, "name");
    console.log("Люди, отсортированные по имени:", JSON.stringify(sortedByName));
    // Пример 4: Использование функции с логированием
    console.log("\nЛогирование вызова функции");
    var loggedFilter = withLogging(filterMultiples);
    var result = loggedFilter([1, 2, 3, 4, 5, 6], 2);
    console.log("Результат с логированием:", JSON.stringify(result));
    console.log("\nПримеры обобщенных функций");
    // Обобщенная фильтрация
    var evenNumbers = filterArray(numbers, function (num) { return num % 2 === 0; });
    console.log("Четные числа:", JSON.stringify(evenNumbers));
    var longFruits = filterArray(fruits, function (fruit) { return fruit.length > 5; });
    console.log("Фрукты с длиной > 5:", JSON.stringify(longFruits));
    // Обобщенное объединение
    var numberString = joinArray(numbers, " ʕ ᵔᴥᵔ ʔ ");
    console.log("Числа как строка:", numberString);
    // Тестирование чистоты функций
    console.log("\nТестирование чистоты функций");
    var originalArray = [1, 2, 3, 4, 5];
    var filtered = filterMultiples(originalArray, 2);
    console.log("Исходный массив:", JSON.stringify(originalArray));
    console.log("Отфильтрованный массив:", JSON.stringify(filtered));
    console.log("Исходный массив не изменился:", originalArray !== filtered);
}
main();
