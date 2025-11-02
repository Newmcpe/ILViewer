import { createEvent, createStore, sample } from "effector";

export type RollbackDialogPayload = {
  reason: string;
  warnUser: boolean;
  lastWarning: boolean;
  useRollback: boolean;
  selectedReasonKey: string | null;
};

export type CommonReason = {
  key: string;
  label: string;
  presetReason: string;
  accent?: boolean;
};

export const COMMON_REASONS: CommonReason[] = [
  { key: "vandalism", label: "Вандализм", presetReason: "Вандализм", accent: true },
  { key: "wikimarkup", label: "Викиразметка", presetReason: "Ошибки в викиразметке" },
  { key: "content-removal", label: "Удаление содержания", presetReason: "Неаргументированное удаление содержания", accent: true },
  { key: "spelling", label: "Орфография/пунктуация", presetReason: "Орфография/пунктуация" },
  { key: "nonsense", label: "Бессмысленное содержание", presetReason: "Бессмысленное содержание" },
  { key: "spam", label: "Спам/Лишние ссылки", presetReason: "Спам / лишние ссылки", accent: true },
  { key: "test-edit", label: "Тестовая правка", presetReason: "Тестовая правка" },
  { key: "kpm", label: "КПМ", presetReason: "Конфликт интересов (КПМ)" },
  { key: "template", label: "Шаблоны", presetReason: "Нарушение использования шаблонов" },
  { key: "copyvio", label: "КОПИВИО", presetReason: "Нарушение АП / копивио" },
  { key: "opinion", label: "Личное мнение", presetReason: "Оригинальное исследование / личное мнение" },
  { key: "bio", label: "Подробности биографии", presetReason: "Избыточные подробности биографии" },
  { key: "comments", label: "Комментарии в статье", presetReason: "Комментарии, размещенные в статье" },
  { key: "not-russian", label: "Не на русском", presetReason: "Правка выполнена не на русском языке" },
];

const INITIAL_STATE = {
  reason: "",
  warnUser: true,
  lastWarning: false,
  useRollback: true,
  selectedReasonKey: null as string | null,
};

export const setReason = createEvent<string>();
export const setWarnUser = createEvent<boolean>();
export const setLastWarning = createEvent<boolean>();
export const setUseRollback = createEvent<boolean>();
export const setSelectedReasonKey = createEvent<string | null>();
export const selectCommonReason = createEvent<CommonReason>();
export const resetDialog = createEvent();

export const $reason = createStore(INITIAL_STATE.reason)
  .on(setReason, (_, reason) => reason)
  .reset(resetDialog);

export const $warnUser = createStore(INITIAL_STATE.warnUser)
  .on(setWarnUser, (_, value) => value)
  .reset(resetDialog);

export const $lastWarning = createStore(INITIAL_STATE.lastWarning)
  .on(setLastWarning, (_, value) => value)
  .reset(resetDialog);

export const $useRollback = createStore(INITIAL_STATE.useRollback)
  .on(setUseRollback, (_, value) => value)
  .reset(resetDialog);

export const $selectedReasonKey = createStore(INITIAL_STATE.selectedReasonKey)
  .on(setSelectedReasonKey, (_, key) => key)
  .reset(resetDialog);

sample({
  clock: selectCommonReason,
  source: $selectedReasonKey,
  fn: (currentKey, commonReason) => {
    const nextKey = currentKey === commonReason.key ? null : commonReason.key;
    return { nextKey, presetReason: nextKey ? commonReason.presetReason : "" };
  },
  target: [
    setSelectedReasonKey.prepend(({ nextKey }: { nextKey: string | null }) => nextKey),
    setReason.prepend(({ presetReason }: { presetReason: string }) => presetReason),
  ],
});

export const $payload = createStore<RollbackDialogPayload>({
  reason: INITIAL_STATE.reason,
  warnUser: INITIAL_STATE.warnUser,
  lastWarning: INITIAL_STATE.lastWarning,
  useRollback: INITIAL_STATE.useRollback,
  selectedReasonKey: INITIAL_STATE.selectedReasonKey,
});

sample({
  clock: [setReason, setWarnUser, setLastWarning, setUseRollback, setSelectedReasonKey],
  source: {
    reason: $reason,
    warnUser: $warnUser,
    lastWarning: $lastWarning,
    useRollback: $useRollback,
    selectedReasonKey: $selectedReasonKey,
  },
  target: $payload,
});

