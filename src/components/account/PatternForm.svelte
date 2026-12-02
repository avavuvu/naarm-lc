<script lang="ts">
  import { actions } from "astro:actions";

  let err = $state(false);
  let title = $state("");
  let pattern = $state("");
  let submitted = $state(false);

  async function createPattern(event: SubmitEvent) {
    event.preventDefault();
    location.reload();
    // Clearing error
    err = false;
    // Creating pattern and returning error if needed
    const { error } = await actions.patterns.create({
      title,
      pattern,
    });
    err = Boolean(error);
    // A pattern has now been submitted
    submitted = true;
    if (!err) {
      title = "";
      pattern = "";
    }
  }
</script>

<div class="border p-2">
  <form class="flex flex-col gap-2" onsubmit={createPattern}>
    <p>got a strudel pattern you want to share? add it here.</p>
    <div>
      <label for="title" class="block">Title: </label>
      <input id="title" name="title" bind:value={title} />
    </div>
    <div>
      <label for="pattern">Pattern: </label>
      <textarea id="pattern" class="w-full" name="pattern" bind:value={pattern}
      ></textarea>
    </div>
    {#if err}
      <div>adding pattern failed, please try again</div>
    {:else if submitted}
      pattern was successfully added
    {/if}
    <button class="self-start mt-2">Add</button>
  </form>
</div>
