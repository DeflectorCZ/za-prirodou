<template>
  <div class="player">
    <iframe
        v-if="playing"
        :src="`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`"
        :title="`Video: ${title}`"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
    />
    <button v-else type="button" class="poster" :aria-label="`Přehrát video: ${title}`" @click="playing = true">
      <img :src="`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`" alt="" loading="lazy">
      <v-icon icon="mdi-play-circle" size="68" class="poster-play" />
    </button>
  </div>
</template>

<script>
/*
  Video z YouTube na šířku. Nejdřív jen náhled, přehrávač se načte až po kliknutí.
  V okně předej :active="dialog", po zavření se video vypne.
*/
export default {
  name: 'VideoPlayer',
  props: {
    videoId: { type: String, required: true },
    title: { type: String, required: true },
    active: { type: Boolean, default: true }
  },
  data() {
    return { playing: false }
  },
  watch: {
    active(isActive) {
      if (!isActive) this.playing = false
    },
    videoId() {
      this.playing = false
    }
  }
}
</script>

<style scoped>
.player {
  position: relative;
  aspect-ratio: 16 / 9;
  border-radius: 16px;
  overflow: hidden;
  background: #0f1a0f;
}

.player iframe,
.poster {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}

.poster {
  padding: 0;
  cursor: pointer;
  background: none;
}

.poster img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.poster-play {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #fff;
  filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.5));
  transition: transform 0.2s ease;
}

.poster:hover .poster-play {
  transform: translate(-50%, -50%) scale(1.1);
}

.poster:focus-visible {
  outline: 3px solid #7b8f3b;
  outline-offset: -3px;
}

@media (prefers-reduced-motion: reduce) {
  .poster-play {
    transition: none;
  }
}
</style>
