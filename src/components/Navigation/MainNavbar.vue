<template>
  <header
    class="sticky top-0 mx-auto bg-book-cream flex h-[78px] w-full px-24 z-10 items-center justify-between gap-5 max-[650px]:h-[68px] max-[650px]:w-[min(calc(100%-32px),520px)]"
  >
    <router-link :to="{ name: 'landing' }">
      <span
        class="brand flex items-center gap-2.5 font-serif text-[1.35rem] font-bold leading-none"
        aria-label="BookCircle home"
      >
        <span
          class="brand-mark grid h-[39px] w-[39px] place-items-center rounded-[14px_14px_14px_5px] bg-[#f8c84b] text-2xl text-[#124c39]"
          >◧</span
        >
        <span
          >BookCircle<small
            class="mt-[5px] block font-sans text-[0.55rem] font-medium text-[#53665d]"
            >Share Knowledge. Grow Futures.</small
          ></span
        >
      </span>
    </router-link>

    <nav
      id="navlinks"
      class="navlinks flex items-center gap-[25px] text-[0.78rem] font-semibold max-[900px]:gap-[13px]"
      aria-label="Main navigation"
    >
      <a href="#how">How It Works</a><a href="#schools">For Schools</a
      ><a href="#donors">For Donors</a><a href="#impact">Our Impact</a
      ><a href="#who">About Us</a>
      <router-link :to="{ name: 'register' }">Sign Up</router-link>
      <router-link :to="{ name: 'donate' }" class="boxed mr-4"
        ><span class="btn btn-yellow btn-small"
          >Donate Books <span class="arrow">→</span></span
        ></router-link
      >
    </nav>
    <button
      id="menu"
      class="menu hidden border-0 bg-transparent text-[1.7rem] text-[#124c39] max-[650px]:block"
      aria-label="Open navigation"
      aria-expanded="false"
    >
      ☰
    </button>
  </header>
</template>
<script lang="ts"></script>
