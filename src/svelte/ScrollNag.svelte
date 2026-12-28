<!-- Svelte 4 syntax on purpose, so it works in Svelte 4 and 5. -->
<script>
  import { SCROLL_NAG_KEYS, scrollNag } from "../scroll-nag.js";
  import { pick } from "../props.js";

  export let as = "div";
  let className = "";
  export { className as class };
  export let style = "";

  $: [options, rest] = pick($$restProps, SCROLL_NAG_KEYS);
</script>

<svelte:element this={as} class={className} {style} use:scrollNag={options} {...rest}><slot /></svelte:element>
