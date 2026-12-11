<template>
  <header
    class="container-fluid sticky bg-white z-50 pb-2 top-0 text-center mb-0"
  >
    <nav class="hidden md:flex justify-between pt-3 px-10 is-align-center">
      <router-link :to="{ name: 'landing' }" class="flex items-center gap-2">
        <img src="@/assets/logo.png" width="80px" alt="Logo" />
        <span class="text-left">
          <h1 class="text-2xl font-bold text-green-700!">BooksForAll</h1>
          <p class="text-sm text-gray-400!">Share Knowledge, Grow Futures</p>
        </span>
      </router-link>
      <!-- <div class="w-full border-b-green-500 border-b-1 mx-12"></div> -->
      <div>
        <router-link :to="{ name: 'landing' }" class="boxed mr-4"
          >Home</router-link
        >
        <router-link :to="{ name: 'donate' }" class="boxed mr-4"
          >Donate Books</router-link
        >
        <router-link :to="{ name: 'contact' }" class="boxed mer-4"
          >Contact</router-link
        >
      </div>
      <div class="w-fit flex">
        <el-button type="plain"
          ><router-link :to="{ name: 'login' }">Login</router-link>
        </el-button>
        <el-button type="primary"
          ><router-link :to="{ name: 'register' }"
            >Create an account
          </router-link></el-button
        >
      </div>
    </nav>
    <nav class="md:hidden p-2">Mobile</nav>
  </header>
</template>
<script lang="ts"></script>
