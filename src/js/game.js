import { SELECTORS } from "./selectors";
import { shuffle, pickRandom } from "./utils";
import { EMOJIS } from "./emoji";
import { generateTemplate } from "./generate-template";

export const generateGame = () => {
  // Получение размера доски
  const board = SELECTORS.board;
  const dimension = SELECTORS.board?.dataset.dimension;

  if (!dimension) {
    throw new Error("Не указан размер доски");
  }

  if (dimension % 2 !== 0) {
    throw new Error("Размер доски должен быть четным"); // четное число обязательно
  }

  const totalCards = dimension * dimension;
  const neededEmojis = totalCards / 2;

  if (neededEmojis > EMOJIS.length) {
    throw new Error("Недостаточно эмодзи для генерации карточек");
  }

  // Достаем случайные 8 эмодзи из общего кол-ва
  const picks = pickRandom(EMOJIS, (dimension * dimension) / 2);

  // Создаем праы и перемешиваем эмодзи
  const shuffledEmojis = shuffle([...picks, ...picks]);

  // Генерируем шаблон карточек
  generateTemplate(shuffledEmojis);
};

const handleCardClick = (event) => {
  const card = event.currentTarget;

  // Если уже перевернута — ничего не делаем
  if (card.classList.contains("flip")) return;

  // Переворачиваем карточку
  card.classList.add("flip");

  // Здесь можно добавить логику сравнения карточек и т.п.
};

// Назначаем обработчик на все карточки
const setupCardEvents = () => {
  const cards = document.querySelectorAll(".card");
  cards.forEach((card) => {
    card.addEventListener("click", handleCardClick);
  });
};
// осн функции
