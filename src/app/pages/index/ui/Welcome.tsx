import type { Component } from "solid-js";
import { Input } from "@shared/ui";

type WelcomeProps = {
  user?: string;
};

export const Welcome: Component<WelcomeProps> = (props) => {
  const user = () => props.user ?? "Newmcpe";

  return (
    <div class="secondary-cont secondary-scroll text-content w-full h-full overflow-y-auto">
      <div class="px-4 py-4">
        <h1 class="text-(--text-h-lg) leading-[1.125] font-bold mb-2">
          Добро пожаловать, {user()}
        </h1>

        <div class="welcome-box max-w-[788px]">
          <form class="flex my-4" role="search">
            <Input
              type="text"
              placeholder="Поиск пользователя"
              aria-label="Поиск пользователя"
              class="flex-1 mr-4"
              autocomplete="off"
            />
            <button type="submit" class="cursor-pointer h-10 px-4 rounded bg-brand-accent text-white hover:bg-brand-accent-hover">
              Найти
            </button>
          </form>

          <div class="flex flex-wrap justify-around mb-4">
            <div class="py-2 px-4 pl-0 flex flex-col items-center">
              <span class="text-lg font-bold pb-2 text-yellow-500">0</span>
              <span class="text-sm opacity-80">Откаты</span>
            </div>
            <div class="py-2 px-4 pl-0 flex flex-col items-center">
              <span class="text-lg font-bold pb-2 text-fuchsia-500">0</span>
              <span class="text-sm opacity-80">Отмены</span>
            </div>
            <div class="py-2 px-4 pl-0 flex flex-col items-center">
              <span class="text-lg font-bold pb-2 text-purple-500">0</span>
              <span class="text-sm opacity-80">КБУ</span>
            </div>
            <div class="py-2 px-4 pl-0 flex flex-col items-center">
              <span class="text-lg font-bold pb-2 text-green-500">0</span>
              <span class="text-sm opacity-80">Правки</span>
            </div>
            <div class="py-2 px-4 pl-0 flex flex-col items-center">
              <span class="text-lg font-bold pb-2 text-red-500">0</span>
              <span class="text-sm opacity-80">Предупр.</span>
            </div>
            <div class="py-2 px-4 pl-0 flex flex-col items-center">
              <span class="text-lg font-bold pb-2 text-orange-500">0</span>
              <span class="text-sm opacity-80">ЗКА</span>
            </div>
            <div class="py-2 px-4 pl-0 flex flex-col items-center">
              <span class="text-lg font-bold pb-2 text-cyan-500">0</span>
              <span class="text-sm opacity-80">УЗ</span>
            </div>
            <div class="py-2 px-4 pl-0 flex flex-col items-center">
              <span class="text-lg font-bold pb-2">0</span>
              <span class="text-sm opacity-80">Всего</span>
            </div>
          </div>

          <div class="mb-4">
            <label class="text-base mb-2 block">Напоминание</label>
            <ul class="list-disc pl-6 text-sm">
              <li class="mb-1">
                ВАЖНО: если приложение работает некорректно, пожалуйста, очистите кэш браузера и перезайдите.
              </li>
              <li class="mb-1">
                Ответственность за все совершаемые действия лежит на владельце аккаунта, с которого они выполняются.
              </li>
              <li class="mb-1">
                Пожалуйста, НЕ используйте откат, если вы не знаете языка проекта (за исключением случаев явного вандализма).
              </li>
              <li>
                Если вы обнаружили баг, пожалуйста, сообщите об этом! Прикрепите также скриншот и/или данные из консоли браузера.
              </li>
            </ul>
          </div>

          <div class="mb-4">
            <label class="text-base mb-2 block">Советы</label>
            <ul class="list-disc pl-6 text-sm">
              <li class="mb-1">
                Если вы используете браузер Chrome, вы можете установить SWViewer как веб-приложение на рабочий стол. См. 
                <a href="#">инструкции</a>.
              </li>
              <li>
                Не знаете, как использовать SWViewer? См. <a href="#">страницу руководства</a>.
              </li>
            </ul>
          </div>

          <div class="mb-8">
            <label class="text-base mb-2 block">Внешние ссылки</label>
            <ul class="list-disc pl-6 text-sm">
              <li class="mb-1">
                Для просмотра списка изменений в приложении см. <a href="#">Changelog</a>.
              </li>
              <li class="mb-1">
                Вы также можете присоединится к нам на <a href="#">IRC-канале</a> или в <a href="#">Discord</a>.
              </li>
              <li class="mb-1">
                Некоторые полезные скрипты/наборы шаблонов для работы: <a href="#">Tagger</a>, <a href="#">Шаблоны предупреждений</a>.
              </li>
              <li>
                Инструменты перевода: <a href="#">Google</a>, <a href="#">Yandex</a>, <a href="#">Promt</a>, <a href="#">Bing</a>, <a href="#">DeepL</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;

