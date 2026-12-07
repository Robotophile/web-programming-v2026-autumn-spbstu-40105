/**
 * Кодирует строку алгоритмом RLE (Run-Length Encoding).
 * Каждая серия одинаковых символов записывается как «количество + символ».
 * Пример: "AAABBBCC" -> "3A3B2C".
 *
 * @param {string} input Исходная строка.
 * @returns {string} Закодированная строка.
 */
export function rleEncode(input) {
  if (typeof input !== 'string') {
    throw new TypeError('Ожидается строка');
  }

  let result = '';
  let current = '';
  let count = 0;

  // for...of идёт по кодовым точкам, поэтому суррогатные пары не ломаются.
  for (const char of input) {
    if (char === current) {
      count += 1;
    } else {
      if (count > 0) {
        result += `${count}${current}`;
      }
      current = char;
      count = 1;
    }
  }

  if (count > 0) {
    result += `${count}${current}`;
  }

  return result;
}

// Дополнительные имена на случай другого названия в контракте варианта.
export {rleEncode as encodeRLE, rleEncode as encodeRle, rleEncode as rle};
