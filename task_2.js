function strToObj(str) {
  const keys = str.split("."); // получаем ключи через метод .split
  const result = {};

  // так, тут корневой объект, который будем возвращать
  let current = result;

  // использую, по сути цикл .forEach чтобы пробежаться по каждому ключику из массива
  keys.forEach((key, index) => {
    current[key] = {}; // создаю пустой объект для текущего ключика

    // не последний ли это ключ в массиве. if(если) не последний - перемещаем указатель current на только что созданный вложенный объект
    if (index < keys.length - 1) {
      // на следующей итерации позволит работать уже внутри объекта
      current = current[key];
    }
  });

  return result; // возвращаю объект со стр. вложенности
}

console.log(strToObj("one.two.three.four.five"));

// В codepen отображается корректно.
// Само по себе решение универсальное, так как если сделать так one.two.three.four.five.one.two.three.four.five - тоже работает.
