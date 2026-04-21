<template>
  <div>
    <b-form-group>
      <b-form-select>
        <option value="1">Option 1</option>
        <option value="2">Option 2</option>
        <option value="3">Option 3</option>
      </b-form-select>

      <b-button class="mt-3" variant="primary" @click="showModal = true">
        Open modal
      </b-button>

      <b-modal v-model="showModal" title="Example modal">
        Modal content
      </b-modal>
    </b-form-group>
  </div>
</template>

<script setup>
const showModal = ref(false)
</script>

<style lang="sass"></style>
