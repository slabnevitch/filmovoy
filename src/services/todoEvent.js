import { ref } from 'vue'

const lastEvent = ref(null);

export function useSavedEvent() {
    function emitSaved() {
    lastEvent.value = { seq: Date.now() + Math.random()}
    // console.log(lastEvent.value.seq)
  }
  return { lastEvent, emitSaved }
}