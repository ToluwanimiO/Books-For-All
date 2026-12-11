<template>
  <main>
    <section class="hero relative overflow-hidden py-8 pb-12 max-[650px]:pt-2" id="home">
      <div
        class="mx-auto grid min-h-[400px] w-[min(1160px,calc(100%-44px))] grid-cols-[0.92fr_1.08fr] items-center gap-10 max-[900px]:gap-[15px] max-[650px]:w-[min(calc(100%-32px),520px)] max-[650px]:grid-cols-1 max-[650px]:gap-2"
      >
        <div>
          <div class="eyebrow">A little giving goes a long way</div>
          <h1
            class="hero-heading my-[15px] mb-5 max-w-[570px] font-serif text-[clamp(2.8rem,5.4vw,5rem)] font-bold leading-[0.99] tracking-[-0.055em] max-[900px]:text-[clamp(2.6rem,6vw,4rem)] max-[650px]:text-[clamp(3rem,12vw,4.3rem)]"
          >
            Every child deserves a chance to <span>learn.</span>
          </h1>
          <p class="max-w-[440px] text-base text-[#53665d]">
            Your unused textbooks can find their way to schools and students who
            need them. Together, we can keep valuable books in use and open more
            doors to a brighter future.
          </p>
          <div class="my-6 mb-[14px] flex flex-wrap gap-3">
            <router-link
              :to="{ name: 'donate' }"
              class="btn btn-primary"
            >
              Donate Books <span class="arrow">→</span>
            </router-link>
            <router-link :to="{ name: 'register' }" class="btn btn-outline">
              Register Your School
            </router-link>
          </div>
          <a
            class="text-link text-[0.82rem] font-semibold underline underline-offset-4"
            href="#how"
            >See how it works ↓</a
          >
        </div>
        <div
          class="hero-art relative grid min-h-[390px] place-items-center max-[650px]:min-h-[300px]"
        >
          <div class="blob yellow"></div>
          <div class="blob teal"></div>
          <div
            class="hero-photo absolute inset-[10px_5%_10px_7%] overflow-hidden"
          >
            <img src="@/assets/images/child-learning.jpg" alt="Child writing" />
          </div>
          <div class="float-note">
            One book can open a world of possibility.
          </div>
          <span class="dot one"></span><span class="dot two"></span>
          <div class="hero-scribble">✳</div>
        </div>
      </div>
    </section>
    <section
      class="promise border-y border-[#e9e4d6] bg-[linear-gradient(120deg,#f3f5e9_0%,#fbf8ef_58%,#f8f1de_100%)] py-[55px] pb-[68px] max-[650px]:py-[45px]"
    >
      <div
        class="mx-auto w-[min(1160px,calc(100%-44px))] max-[650px]:w-[min(calc(100%-32px),520px)]"
      >
        <div
          class="mb-7 flex items-end justify-between gap-[30px] max-[650px]:block"
        >
          <div>
            <div class="eyebrow">Small actions. Lasting change.</div>
            <h2 class="section-title max-w-[600px]">
              A book can travel further than you think.
            </h2>
          </div>
          <p class="section-intro max-w-[650px] text-[#53665d]">
            When you give a textbook, you're not just passing on a book — you're
            passing on opportunity.
          </p>
        </div>
        <div
          class="grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[650px]:gap-2"
        >
          <article class="benefit">
            <div class="iconbox">📚</div>
            <h3>Give Books a Second Life</h3>
            <p>
              Turn unused textbooks into valuable resources for schools and
              students.
            </p>
          </article>
          <article class="benefit">
            <div class="iconbox">🏫</div>
            <h3>Support Schools</h3>
            <p>
              Help schools access textbooks that support their curriculum and
              students.
            </p>
          </article>
          <article class="benefit">
            <div class="iconbox">🤲</div>
            <h3>Make Learning More Accessible</h3>
            <p>
              More books mean more opportunities for every child to learn and
              grow.
            </p>
          </article>
          <article class="benefit">
            <div class="iconbox">♻️</div>
            <h3>Keep Useful Books in Circulation</h3>
            <p>Extend the life of good books and reduce unnecessary waste.</p>
          </article>
        </div>
      </div>
    </section>
    <section
      class="mission mx-auto grid w-[min(1160px,calc(100%-44px))] grid-cols-2 items-center gap-[70px] py-[78px] max-[650px]:w-[min(calc(100%-32px),520px)] max-[650px]:grid-cols-1 max-[650px]:gap-[25px] max-[650px]:py-[55px]"
      id="mission"
    >
      <div
        class="photo-collage relative min-h-[380px] max-[650px]:order-2 max-[650px]:min-h-[315px]"
      >
        <div class="shape-dot"></div>
        <div class="shape-splash"></div>
        <div
          class="collage-main absolute left-[8%] top-[22px] h-[320px] w-[75%] overflow-hidden"
        >
          <img
            src="@/assets/images/possibilities.jpg"
            alt="Child with a stack of books"
          />
        </div>
        <div class="circle-photo one">
          <img
            src="@/assets/images/happy-children.jpg"
            alt="Children smiling"
          />
        </div>
        <div class="circle-photo two">
          <img
            src="@/assets/images/library.jpg"
            alt="Library shelves with books"
          />
        </div>
      </div>
      <div class="mission-copy max-[650px]:order-1">
        <div class="eyebrow">Our mission</div>
        <h2 class="section-title">
          A future should never be limited by a lack of books.
        </h2>
        <p>
          Textbooks help learners practise, discover new possibilities, and
          build the skills they need for a brighter future. They also give
          teachers resources to create more engaging learning experiences, even
          when budgets are limited.
        </p>
        <p>
          BookCircle connects unused textbooks in homes with schools that need
          them. We make it simpler for people to donate, and for useful books to
          reach the learners who need them most.
        </p>
        <div class="mission-quote">
          “The knowledge inside a book shouldn't stop with its first reader.”
        </div>
      </div>
    </section>
    <section
      class="impact bg-[#fffdf8] py-16 pb-[76px] max-[650px]:py-[50px]"
      id="impact"
    >
      <div
        class="mx-auto w-[min(1160px,calc(100%-44px))] max-[650px]:w-[min(calc(100%-32px),520px)]"
      >
        <div
          class="impact-top mb-7 flex items-end justify-between gap-[25px] max-[650px]:block"
        >
          <div>
            <div class="eyebrow">Real impact, shared together</div>
            <h2 class="section-title">The difference we can make together.</h2>
            <!-- <p class="section-intro">
              More books. More opportunities. A stronger future for every
              learner.
            </p> -->
          </div>
        </div>
        <div
          class="impact-layout grid grid-cols-[1fr_260px] gap-5 max-[900px]:grid-cols-1"
        >
          <div
            class="impact-cards grid grid-cols-3 gap-4 max-[650px]:grid-cols-2"
          >
            <article class="impact-card max-[650px]:col-span-2">
              <img
                src="@/assets/images/technical-drawing.jpg"
                alt="Technical Drawing Student"
              />
              <div class="impact-card-body">
                <h3>Improved Literacy</h3>
                <p>
                  Owning a textbook alone can raise a child’s literacy scores by
                  up to 20%
                </p>
                <a
                  class="learn"
                  href="https://unesdoc.unesco.org/ark:/48223/pf0000243321"
                  >View source →</a
                >
                <br />
                <i class="text-[10px] text-gray-500">Source: UNESCO</i>
              </div>
            </article>

            <article class="impact-card max-[650px]:col-span-2">
              <img
                src="@/assets/images/text-books.jpg"
                alt="A collection of books"
              />
              <div class="impact-card-body">
                <h3>Waste Minimization</h3>
                <p>
                  Reducing the number of secondhand books ending up in
                  landfills, incinerated, or discarded as waste
                </p>
                <!-- <a class="learn" href="#donate">Learn more →</a> -->
              </div>
            </article>
            <article class="impact-card max-[650px]:col-span-2">
              <img
                src="@/assets/images/classroom.jpg"
                alt="Students in class"
              />
              <div class="impact-card-body">
                <h3>Schools supported</h3>
                <p>Schools connected with available learning resources.</p>
                <a class="learn" href="#schools">See list of schools →</a>
              </div>
            </article>
          </div>
          <aside class="stat-panel flex flex-col justify-center">
            <div class="mini">The bigger picture</div>
            <div class="stat-phrase pt-2">94 in</div>
            <div
              class="wheel-number"
              aria-label="Replace with verified statistic"
            >
              <div class="digit">
                <span
                  >0<br />1<br />2<br />3<br />4<br />5<br />6<br />7<br />8<br />9</span
                >
              </div>
              <div class="digit">
                <span
                  >0<br />1<br />2<br />3<br />4<br />5<br />6<br />7<br />8<br />9</span
                >
              </div>
              <div class="digit">
                <span
                  >0<br />1<br />2<br />3<br />4<br />5<br />6<br />7<br />8<br />9</span
                >
              </div>
            </div>
            <h3>children under 5 do not have 3 or more children's books at home.</h3>
           
            <p class="source">
              Source: UNICEF, 2022, <a class="text-blue-500! underline!" href="https://www.unicef.org/nigeria/media/7736/file/UNICEF%20Nigeria%20Cheat%20Sheet:%20Foundational%20Learning.pdf">Link</a>
            </p>
          </aside>
        </div>
        <div class="eyebrow mt-[26px]">Our community's growing impact</div>
        <div
          class="mt-3 grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[650px]:gap-2"
        >
          <article class="benefit">
            <div class="iconbox">🏫</div>
            <h3><span class="count" data-target="0">0</span> schools</h3>
            <p>Schools registered on the platform.</p>
          </article>
          <article class="benefit">
            <div class="iconbox">👥</div>
            <h3><span class="count" data-target="0">0</span> donors</h3>
            <p>People choosing to pass knowledge on.</p>
          </article>
          <article class="benefit">
            <div class="iconbox">💛</div>
            <h3><span class="count" data-target="0">0</span> donations</h3>
            <p>Contributions recorded by the platform.</p>
          </article>
          <article class="benefit">
            <div class="iconbox">📖</div>
            <h3><span class="count" data-target="0">0</span> books</h3>
            <p>Textbooks donated and recorded.</p>
          </article>
        </div>
      </div>
    </section>
    <section
      class="who mx-auto w-[min(1160px,calc(100%-44px))] py-20 max-[650px]:w-[min(calc(100%-32px),520px)] max-[650px]:py-[55px]"
      id="who"
    >
      <div
        class="who-grid grid grid-cols-2 items-center gap-[50px] max-[650px]:grid-cols-1 max-[650px]:gap-[25px]"
      >
        <div class="who-copy">
          <div class="eyebrow">Who we are</div>
          <h2 class="section-title">
            We believe a book should never stop being useful.
          </h2>
          <p>
            We are building a community that helps good textbooks find new
            readers. By connecting homes with schools, we can make better use of
            the books already around us and help more learners access the
            resources they need.
          </p>
          <div class="three-in-one mt-6 flex flex-wrap gap-2.5">
            <span class="pill">🏡 Declutter your home</span
            ><span class="pill">📚 Empower a learner</span
            ><span class="pill">🌱 Reduce waste</span>
          </div>
          <p class="my-2">
            One thoughtful act can do three good things: free up space, support
            education, and keep useful books in circulation.
          </p>
          <!-- <a class="btn btn-primary" href="#donate"
            >Be part of the change <span class="arrow">→</span></a
          > -->
        </div>
        <div class="path-visual relative p-5 px-2.5">
          <div
            class="path-line grid grid-cols-2 gap-[15px] max-[650px]:gap-[9px]"
          >
            <div class="path-step">
              <span>🏠</span>From homes and communities
            </div>
            <div class="path-step"><span>📗</span>Through BookCircle</div>
            <div class="path-step"><span>🌱</span>Useful books stay in use</div>
            <div class="path-step"><span>🏫</span>To schools and learners</div>
          </div>
        </div>
      </div>
    </section>
    <section
      class="audience mx-auto w-[min(1160px,calc(100%-44px))] pb-[76px] pt-2.5 max-[650px]:w-[min(calc(100%-32px),520px)] max-[650px]:pb-[50px]"
    >
      <div class="audience-grid grid gap-5">
        <article class="audience-card donor" id="donors">
          <div class="audience-photo">
            <img src="@/assets/images/donors.jpg" alt="Donor holding books" />
          </div>
          <div>
            <div class="eyebrow">For donors</div>
            <h3>Your bookshelf could be someone's breakthrough.</h3>
            <p>
              Clear your space, contribute to education, and extend the life of
              valuable books.
            </p>
            <ul class="checklist">
              <li>Declutter your home</li>
              <li>Drop books at nearby schools</li>
              <li>Make a real contribution to education</li>
            </ul>
            <router-link to="/donate"><a class="btn btn-primary btn-small" href="#donate"
              >Become a Donor →</a
            ></router-link>
          </div>
        </article>
        <article class="audience-card school" id="schools">
          <div class="audience-photo">
            <img
              src="@/assets/images/schools.jpg"
              alt="Students learning together"
            />
          </div>
          <div>
            <div class="eyebrow">For schools</div>
            <h3>More books. More room to grow.</h3>
            <p>
              Help your school connect with
              available textbooks.
            </p>
            <ul class="checklist">
              <li>Simply register your school, filling contact details and address</li>
              <li>Donors drop books at your school</li>
              <li>Distribute books to students who need it</li>
            </ul>
            <router-link to="/register">
              <a class="btn btn-primary btn-small" href="#register-school"
                >Register a School →</a
              >
            </router-link>
          </div>
        </article>
      </div>
    </section>
    <section class="how bg-[#f2f5eb] py-[65px] pb-20 text-center" id="how">
      <div
        class="mx-auto w-[min(1160px,calc(100%-44px))] max-[650px]:w-[min(calc(100%-32px),520px)]"
      >
        <div class="eyebrow">Simple steps, a bigger impact</div>
        <h2 class="section-title">How it works</h2>
        <p class="section-intro mx-auto">
          A simple process that helps books travel from your hands to a
          student's.
        </p>
        <div
          class="steps mt-[42px] grid grid-cols-4 gap-[18px] text-left max-[650px]:grid-cols-2 max-[650px]:gap-x-2.5 max-[650px]:gap-y-7"
        >
          <article class="step">
            <div class="step-icon">👤</div>
            <h3>1. Sign up</h3>
            <p>Donors and schools create accounts and provide their details.</p>
          </article>
          <article class="step">
            <div class="step-icon">🔍</div>
            <h3>2. Search for schools</h3>
            <p>Donors search for nearby schools.</p>
          </article>
          <article class="step">
            <div class="step-icon">🤝</div>
            <h3>3. Drop off</h3>
            <p>
              Donors identify a school and drop off the books at address of the school.
            </p>
          </article>
          <article class="step">
            <div class="step-icon">🏫</div>
            <h3>4. Put books back to work</h3>
            <p>
              Books reach schools, where they support teachers and students.
            </p>
          </article>
        </div>
      </div>
    </section>
    <section
      class="cta-band relative overflow-hidden bg-[#124c39] py-[30px] text-white"
      id="donate"
    >
      <div
        class="cta-inner mx-auto grid w-[min(1160px,calc(100%-44px))] grid-cols-[0.8fr_1.2fr_0.9fr] items-center gap-[25px] max-[900px]:grid-cols-[0.6fr_1.4fr] max-[650px]:w-[min(calc(100%-32px),520px)] max-[650px]:grid-cols-1 max-[650px]:gap-[18px]"
      >
        <div class="cta-image h-40 overflow-hidden">
          <img
            src="@/assets/images/learning-child.jpg"
            alt="Child learning in school"
          />
        </div>
        <div>
          <div class="eyebrow" style="color: #ffcf57">
            Together, we can do more
          </div>
          <h2 class="text-white!">Let's help knowledge travel further.</h2>
          <p class="text-[0.86rem] text-[#dce9df]!">
            More books. More opportunities. A brighter future for more learners.
          </p>
        </div>
        <div
          class="cta-buttons flex flex-wrap gap-2.5 max-[900px]:col-start-2 max-[650px]:col-auto"
        >
          <router-link to="/donate">
            <a class="btn btn-yellow" href="#donor-signup">Donate Books →</a>
          </router-link>
          <router-link to="/register">
            <a class="btn btn-outline" href="#register-school">
              Register a School →
            </a>
          </router-link>
        </div>
      </div>
    </section>
  </main>
  <footer
    class="footer mx-auto w-[min(1160px,calc(100%-44px))] py-[27px] pb-[15px] max-[650px]:w-[min(calc(100%-32px),520px)]"
  >
    <div
      class="footer-top flex items-center justify-between gap-5 border-b border-[#e8e5da] pb-5 max-[650px]:items-start max-[650px]:flex-col"
    >
      <a
        class="brand flex items-center gap-2.5 font-serif text-[1.35rem] font-bold leading-none"
        href="#home"
        ><span
          class="brand-mark grid h-[39px] w-[39px] place-items-center rounded-[14px_14px_14px_5px] bg-[#f8c84b] text-2xl text-[#124c39]"
          >◧</span
        ><span
          >BookCircle<small
            class="mt-[5px] block font-sans text-[0.55rem] font-medium text-[#53665d]"
            >Share Knowledge. Grow Futures.</small
          ></span
        ></a
      >
      <nav
        class="footer-links flex flex-wrap gap-[18px] text-[0.75rem] text-[#53665d] max-[650px]:gap-3"
      >
        <a href="#how">How It Works</a><a href="#schools">For Schools</a
        ><a href="#donors">For Donors</a><a href="#impact">Our Impact</a
        ><a href="mailto:you@example.com">Contact: you@example.com</a>
      </nav>
    </div>
    <div
      class="footer-bottom flex justify-between gap-5 pt-[15px] text-[0.7rem] text-[#53665d] max-[650px]:items-start max-[650px]:flex-col"
    >
      <span>© 2026 BookCircle. Share knowledge, grow futures.</span
      ><span>Privacy Policy · Terms of Use</span
      ><span class="footer-note"
        >A good book can go further. Help it get there. ♡</span
      >
    </div>
  </footer>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
let menu: HTMLButtonElement | null = null
let nav: HTMLElement | null = null
let countObserver: IntersectionObserver | null = null

onMounted(() => {
  menu = document.getElementById('menu') as HTMLButtonElement | null
  nav = document.getElementById('navlinks')

  const toggleMenu = () => {
    if (!menu || !nav) return
    const open = nav.classList.toggle('open')
    menu.setAttribute('aria-expanded', String(open))
    menu.textContent = open ? '×' : '☰'
  }

  menu?.addEventListener('click', toggleMenu)

  const closeMenu = () => {
    if (!menu || !nav) return
    nav.classList.remove('open')
    menu.setAttribute('aria-expanded', 'false')
    menu.textContent = '☰'
  }
  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu)
  })

  // Counters intentionally start at zero. Replace data-target values with verified figures or populate them from your backend.
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches
  const counters = document.querySelectorAll<HTMLElement>('.count')

  countObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const el = entry.target as HTMLElement
        countObserver?.unobserve(el)
        const target = Number(el.dataset.target || 0)

        if (reduceMotion) {
          el.textContent = target.toLocaleString()
          return
        }

        const start = performance.now()
        const duration = 1100

        function tick(now: number) {
          const progress = Math.min((now - start) / duration, 1)
          el.textContent = Math.floor(
            target * (1 - Math.pow(1 - progress, 3))
          ).toLocaleString()
          if (progress < 1) requestAnimationFrame(tick)
        }

        requestAnimationFrame(tick)
      })
    },
    { threshold: 0.5 }
  )

  counters.forEach((el) => countObserver?.observe(el))
})

onUnmounted(() => {
  countObserver?.disconnect()
})
</script>
<style>
html {
  scroll-padding-top: 80px; /* Replace 80px with your sticky header's height + padding */
  scroll-behavior: smooth;  /* Optional: makes the jump animate smoothly */
}
</style>