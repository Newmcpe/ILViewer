import { ChevronLeft, ExternalLink, MessageSquare, MoreHorizontal, Trash2, Undo2 } from "lucide-solid";
import { createMemo, createSignal } from "solid-js";

import { ActionButton, BottomActionBar } from "@shared/ui";

import styles from "./DiffPage.module.scss";
import RollbackWithCommentDialog, { type RollbackDialogPayload } from "./RollbackWithCommentDialog";

type DiffPageProps = {
  tableContent?: string;
};

export default function DiffPage(props: DiffPageProps) {
  const defaultContent = `<tr>\n  <td colspan="2" class="diff-lineno">Строка 9:</td>\n  <td colspan="2" class="diff-lineno">Строка 9:</td>\n</tr>\n<tr>\n  <td class="diff-marker"></td>\n  <td class="diff-context diff-side-deleted"><div> |Полное имя         = </div></td>\n  <td class="diff-marker"></td>\n  <td class="diff-context diff-side-added"><div> |Полное имя         = </div></td>\n</tr>\n<tr>\n  <td class="diff-marker"></td>\n  <td class="diff-context diff-side-deleted"><div> |Прозвище           = </div></td>\n  <td class="diff-marker"></td>\n  <td class="diff-context diff-side-added"><div> |Прозвище           = </div></td>\n</tr>\n<tr>\n  <td class="diff-marker" data-marker="−"></td>\n  <td class="diff-deletedline diff-side-deleted"><div> |Проживание         = [[Старый Оскол]], [[Белгородская область<del class="diffchange diffchange-inline">]]</del>, [[Россия]]</div></td>\n  <td class="diff-marker" data-marker="+"></td>\n  <td class="diff-addedline diff-side-added"><div> |Проживание         = [[Старый Оскол]], [[Белгородская область,<ins class="diffchange diffchange-inline">Воронеж</ins> [[Россия]]</div></td>\n</tr>\n<tr>\n  <td class="diff-marker"></td>\n  <td class="diff-context diff-side-deleted"><div> |Весовая категория  = Легчайшая (61 кг) </div></td>\n  <td class="diff-marker"></td>\n  <td class="diff-context diff-side-added"><div> |Весовая категория  = Легчайшая (61 кг) </div></td>\n</tr>\n<tr>\n  <td class="diff-marker"></td>\n  <td class="diff-context diff-side-deleted"><div> |Размах рук         = 178 см</div></td>\n  <td class="diff-marker"></td>\n  <td class="diff-context diff-side-added"><div> |Размах рук         = 178 см</div></td>\n</tr>\n<tr>\n  <td class="diff-marker"></td>\n  <td class="diff-context diff-side-deleted"><div> |Команда            = Fedor Team</div></td>\n  <td class="diff-marker"></td>\n  <td class="diff-context diff-side-added"><div> |Команда            = Fedor Team</div></td>\n</tr>\n<tr>\n  <td class="diff-marker" data-marker="−"></td>\n  <td class="diff-deletedline diff-side-deleted"><div> |Тренер             = [[Емельяненко, Фёдор Владимирович|Фёдор Емельяненко]],&lt;br&gt;Рустам Кучкаров</div></td>\n  <td class="diff-marker" data-marker="+"></td>\n  <td class="diff-addedline diff-side-added"><div> |Тренер             = [[Емельяненко, Фёдор Владимирович|Фёдор Емельяненко]],<ins class="diffchange diffchange-inline">Воронов Владимир Михайлович </ins>&lt;br&gt;Рустам Кучкаров</div></td>\n</tr>\n<tr>\n  <td class="diff-marker"></td>\n  <td class="diff-context diff-side-deleted"><div> |Стиль              = [[Армейский рукопашный бой|Рукопашный бой]]</div></td>\n  <td class="diff-marker"></td>\n  <td class="diff-context diff-side-added"><div> |Стиль              = [[Армейский рукопашный бой|Рукопашный бой]]</div></td>\n</tr>\n<tr>\n  <td class="diff-marker"></td>\n  <td class="diff-context diff-side-deleted"><div> |Степень мастерства = </div></td>\n  <td class="diff-marker"></td>\n  <td class="diff-context diff-side-added"><div> |Степень мастерства = </div></td>\n</tr>\n<tr>\n  <td colspan="2" class="diff-lineno">Строка 34:</td>\n  <td colspan="2" class="diff-lineno">Строка 34:</td>\n</tr>\n<tr>\n  <td class="diff-marker"></td>\n  <td class="diff-context diff-side-deleted"><div>}}</div></td>\n  <td class="diff-marker"></td>\n  <td class="diff-context diff-side-added"><div>}}</div></td>\n</tr>\n<tr>\n  <td class="diff-marker"></td>\n  <td class="diff-context diff-side-deleted"><br /></td>\n  <td class="diff-marker"></td>\n  <td class="diff-context diff-side-added"><br /></td>\n</tr>\n<tr>\n  <td class="diff-marker" data-marker="−"></td>\n  <td class="diff-deletedline diff-side-deleted"><div>'''Никита Михайлов''' (род. [[27 октября]] [[1998 год]]а, [[Лиски]], [[Россия]])&lt;ref name=":3"&gt;{{cite web |url=https://mma.metaratings.ru/persons/nikita-mixailov/ |title=Никита Михайлов |publisher=[[Метарейтинг]] |access-date=2023-09-16 |archive-date=2023-08-06 |archive-url=https://web.archive.org/web/20230806163629/https://mma.metaratings.ru/persons/nikita-mixailov/ |url-status=live }}&lt;/ref&gt; — российский боец [[Смешанные боевые искусства|смешанных единоборств]], представитель легчайшей весовой категории. Выступает на профессиональном уровне с 2016 года, известен по участию в турнирах престижной бойцовской организации [[Bellator<del class="diffchange diffchange-inline">]]</del>. Ученик [[Емельяненко, Фёдор Владимирович|Фёдора Емельяненко]].</div></td>\n  <td class="diff-marker" data-marker="+"></td>\n  <td class="diff-addedline diff-side-added"><div>'''Никита Михайлов''' (род. [[27 октября]] [[1998 год]]а, [[Лиски]], [[Россия]])&lt;ref name=":3"&gt;{{cite web |url=https://mma.metaratings.ru/persons/nikita-mixailov/ |title=Никита Михайлов |publisher=[[Метарейтинг]] |access-date=2023-09-16 |archive-date=2023-08-06 |archive-url=https://web.archive.org/web/20230806163629/https://mma.metaratings.ru/persons/nikita-mixailov/ |url-status=live }}&lt;/ref&gt; — российский боец [[Смешанные боевые искусства|смешанных единоборств]], представитель легчайшей весовой категории. Выступает на профессиональном уровне с 2016 года, известен по участию в турнирах престижной бойцовской организации [[Bellator<ins class="diffchange diffchange-inline">,Figt Nights,RCC,Ural Fc</ins>. Ученик [[Емельяненко, Фёдор Владимирович|Фёдора Емельяненко]].</div></td>\n</tr>\n<tr>\n  <td class="diff-marker"></td>\n  <td class="diff-context diff-side-deleted"><br /></td>\n  <td class="diff-marker"></td>\n  <td class="diff-context diff-side-added"><br /></td>\n</tr>\n<tr>\n  <td class="diff-marker"></td>\n  <td class="diff-context diff-side-deleted"><div>== Биография ==</div></td>\n  <td class="diff-marker"></td>\n  <td class="diff-context diff-side-added"><div>== Биография ==</div></td>\n</tr>\n`;

  const tableContent = createMemo(() => {
    if (props.tableContent) return props.tableContent;
    
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      const contentParam = urlParams.get("content");
      if (contentParam) {
        try {
          return decodeURIComponent(contentParam);
        } catch {
          return contentParam;
        }
      }
    }
    
    return defaultContent;
  });

  const [isRollbackDialogOpen, setRollbackDialogOpen] = createSignal(false);

  const handleRollbackDialogSubmit = (payload: RollbackDialogPayload) => {
    console.log("Откат с комментарием", payload);
  };

  const handlePreviousDiff = () => {
    console.log("Предыдущий дифф");
  };

  const handleQuickRollback = () => {
    console.log("Быстрый откат (реверс)");
  };

  const handleRollbackWithComment = () => {
    setRollbackDialogOpen(true);
  };

  const handleKBUPanel = () => {
    console.log("КБУ - Быстрое удаление");
  };

  const handleOpenInBrowser = () => {
    console.log("Открыть дифф в браузере");
  };

  const handleMoreOptions = () => {
    console.log("Другое");
  };

  return (
    <div class={styles.diffPage}>
      <div class={styles.diffContainer}>
        <h1 class={styles.diffTitle}>Разница (diff)</h1>
        <table class={styles.diffTable}>
          <colgroup>
            <col class={styles.diffMarkerCol} />
            <col class={styles.diffContentCol} />
            <col class={styles.diffMarkerCol} />
            <col class={styles.diffContentCol} />
          </colgroup>
          {/* eslint-disable-next-line solid/no-innerhtml */}
          <tbody innerHTML={tableContent()} />
        </table>
      </div>

      <BottomActionBar>
        <ActionButton onClick={handlePreviousDiff} tooltip="Предыдущий дифф" icon={ChevronLeft} />
        <ActionButton onClick={handleQuickRollback} tooltip="Быстрый откат" icon={Undo2} />
        <ActionButton onClick={handleRollbackWithComment} tooltip="Откат с комментарием" icon={MessageSquare} />
        <ActionButton onClick={handleKBUPanel} tooltip="КБУ - Быстрое удаление" icon={Trash2} />
        <ActionButton onClick={handleOpenInBrowser} tooltip="Открыть дифф в браузере" icon={ExternalLink} />
        <ActionButton onClick={handleMoreOptions} tooltip="Другое" icon={MoreHorizontal} />
      </BottomActionBar>
      <RollbackWithCommentDialog
        open={isRollbackDialogOpen()}
        onOpenChange={(open) => { setRollbackDialogOpen(open); }}
        onSubmit={handleRollbackDialogSubmit}
      />
    </div>
  );
}
