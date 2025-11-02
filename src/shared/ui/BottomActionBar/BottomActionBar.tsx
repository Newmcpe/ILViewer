import type { ParentComponent } from "solid-js";

export type BottomActionBarProps = {
  class?: string;
};

const BottomActionBar: ParentComponent<BottomActionBarProps> = (props) => {
  return (
    <div class="fixed bottom-10 z-50 left-[calc(50%+28px)] -translate-x-1/2" >
      <div
        class={`flex items-center gap-2 bg-bc-primary rounded-full px-5 py-4 shadow-xl border-2 border-overlay-secondary ${props.class || ""}`}
      >
        {props.children}
      </div>
    </div>
  );
};

export default BottomActionBar;

