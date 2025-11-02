import { Dialog } from "@ark-ui/solid";
import {
  $lastWarning,
  $payload,
  $reason,
  $selectedReasonKey,
  $useRollback,
  $warnUser,
  COMMON_REASONS,
  resetDialog,
  selectCommonReason,
  setLastWarning,
  setReason,
  setUseRollback,
  setWarnUser,
  type RollbackDialogPayload,
} from "@pages/diff";
import { useUnit } from "effector-solid";
import { For, Show, createEffect, createMemo } from "solid-js";

import { Switch, Input } from "@shared/ui";

type RollbackWithCommentDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit?: (payload: RollbackDialogPayload) => void;
};

export default function RollbackWithCommentDialog(props: RollbackWithCommentDialogProps) {
  const reason = useUnit($reason);
  const warnUser = useUnit($warnUser);
  const lastWarning = useUnit($lastWarning);
  const useRollback = useUnit($useRollback);
  const selectedReasonKey = useUnit($selectedReasonKey);
  const payload = useUnit($payload);

  const setReasonFn = useUnit(setReason);
  const setWarnUserFn = useUnit(setWarnUser);
  const setLastWarningFn = useUnit(setLastWarning);
  const setUseRollbackFn = useUnit(setUseRollback);
  const selectCommonReasonFn = useUnit(selectCommonReason);
  const resetDialogFn = useUnit(resetDialog);

  createEffect(() => {
    if (!props.open) {
      resetDialogFn();
    }
  });

  const handleClose = () => props.onOpenChange(false);

  const handleSubmit = () => {
    const submitPayload: RollbackDialogPayload = {
      ...payload(),
      reason: payload().reason.trim(),
    };

    props.onSubmit?.(submitPayload);
    handleClose();
  };

  const handleWarnUserChange = (details: { checked: boolean }): void => {
    setWarnUserFn(details.checked);
  };

  const handleLastWarningChange = (details: { checked: boolean }): void => {
    setLastWarningFn(details.checked);
  };

  const handleUseRollbackChange = (details: { checked: boolean }): void => {
    setUseRollbackFn(details.checked);
  };

  const sortedCommonReasons = createMemo(() =>
    [...COMMON_REASONS].sort((a, b) => {
      if (a.accent && !b.accent) return -1;
      if (!a.accent && b.accent) return 1;
      return 0;
    })
  );

  return (
    <Dialog.Root open={props.open} onOpenChange={(details) => props.onOpenChange(details.open)}>
      <Show when={props.open}>
        <Dialog.Backdrop class="fixed inset-0 bg-overlay/70 backdrop-blur-sm z-40" />
        <Dialog.Positioner class="fixed inset-0 z-50 flex items-center justify-center px-4 py-12">
          <Dialog.Content class="w-full max-w-lg rounded-2xl border border-overlay-secondary bg-surface shadow-2xl text-content">
            <header class="flex items-start justify-between gap-4 border-b border-overlay-secondary px-6 pt-4">
              <div>
                <Dialog.Title class="text-lg font-semibold">Откат с комментарием</Dialog.Title>
                <Dialog.Description class="sr-only">
                  Укажите причину отката и дополнительные параметры предупреждения
                </Dialog.Description>
              </div>
              <div class="flex items-center gap-3 text-sm text-content-muted">
                <Dialog.CloseTrigger
                  class="cursor-pointer rounded-lg border border-transparent px-2 py-1 text-content-muted transition hover:border-overlay-secondary hover:text-content"
                  aria-label="Закрыть"
                >
                  ✕
                </Dialog.CloseTrigger>
              </div>
            </header>
            <div class="px-8 py-4">
              <label class="mb-4 flex flex-col gap-2 text-sm">
                <div class="flex gap-3">
                  <Input
                    class="flex-1"
                    value={reason()}
                    onInput={(event) => setReasonFn(event.currentTarget.value)}
                    placeholder="Введите причину"
                  />
                  <button
                    type="button"
                    onClick={handleSubmit}
                    class="cursor-pointer rounded-xl bg-brand-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={!reason().trim()}
                  >
                    Откатить
                  </button>
                </div>
              </label>

              <div class="flex flex-col gap-4 text-sm">
                <Switch
                  checked={warnUser()}
                  onCheckedChange={handleWarnUserChange}
                  label="Предупредить пользователя"
                  description="При включенном параметре на страницу обсуждения пользователя будет отправлено предупреждение после выбора одной из частых причин отката (только помеченной зелёным)."
                />

                <Switch
                  checked={lastWarning()}
                  onCheckedChange={handleLastWarningChange}
                  label="Последнее предупреждение"
                  description="Выберите, если хотите отправить предупреждение максимального уровня."
                />

                <Switch
                  checked={useRollback()}
                  onCheckedChange={handleUseRollbackChange}
                  label="Использовать отмену"
                  description="Выберите, если хотите использовать отмену вместо отката."
                />
              </div>

              <section class="mt-6">
                <h2 class="text-sm font-semibold text-content">Частые причины:</h2>
                <div class="mt-3 flex flex-wrap gap-2">
                  <For each={sortedCommonReasons()}>
                    {(reasonOption) => (
                      <button
                        type="button"
                        onClick={() => selectCommonReasonFn(reasonOption)}
                        class={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition ${selectedReasonKey() === reasonOption.key
                          ? "border-brand-accent bg-brand-accent/20 text-brand-accent"
                          : reasonOption.accent
                            ? "border-success-green/50 bg-success-green/25 text-success-green"
                            : "border-overlay-secondary bg-overlay/60 text-content-muted hover:text-content hover:bg-overlay/80"
                          }`}
                      >
                        {reasonOption.label}
                      </button>
                    )}
                  </For>
                </div>
              </section>
            </div>
          </Dialog.Content>
        </Dialog.Positioner>
      </Show>
    </Dialog.Root>
  );
}

export type { RollbackDialogPayload } from "@pages/diff";