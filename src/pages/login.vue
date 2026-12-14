<template>
   <header
      class="mx-auto bg-book-cream flex h-[78px] w-full px-10 md:px-24 z-10 items-center justify-between gap-5 max-[650px]:h-[68px]"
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
    </header>
  <div class="gh-container flex justify-center">
    <div class="gh-container--form">
      <div class="gh-container--form__header">
        <h2 class="header font-display! md:mt-10!">LOG INTO YOUR ACCOUNT</h2>
      </div>
      <div class="gh-container--form__content">
        <el-form
          :model="form"
          label-position="top"
          ref="loginForm"
          :rules="rules"
        >
          <el-form-item label="Email" prop="email">
            <el-input type="text" v-model="form.email" />
          </el-form-item>
          <el-form-item label="Password" prop="password">
            <el-input :type="passwordFieldType" v-model="form.password" />
            <div class="show-password hidden-lg" @click="showPassword">
              {{ passwordToggleText }}
            </div>
            <div class="show-password hidden-md" @click="showPassword">
              {{ passwordToggleText.slice(0, 4) }}
            </div>
          </el-form-item>
        </el-form>
        <div class="actions">
          <p>
            <router-link :to="{ name: 'forgot-password' }"
              >Forgot your password?</router-link
            >
          </p>
          <el-button
            type="primary"
            class="text-black!"
            :loading="loading"
            :disabled="disableLogin"
            @click="login(loginForm)"
            >Log in</el-button
          >
          <div class="divider"></div>
        </div>
        <div class="sub-head text-center mt-3">
          <span>Don’t have an account?</span>
          <router-link :to="{ name: 'register' }">Create one here.</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useAuthStore } from '../store/auth'
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { AuthCredentials } from '@/types'
import { ElMessage, FormInstance, FormRules } from 'element-plus'

const store = useAuthStore()
const router = useRouter()

const form = reactive<AuthCredentials>({
  email: '',
  password: '',
})
const loginForm = ref<FormInstance>()
const loading = ref(false)
const disableLogin = computed(() => form.email === '' || form.password === '')
const rules = ref<FormRules<AuthCredentials>>({
  password: [
    {
      required: true,
      message: 'Password is required',
      trigger: 'change',
    },
  ],
  email: [
    {
      required: true,
      message: 'Email address is required',
      trigger: 'change',
    },
    {
      type: 'email',
      message: 'Email address is not valid',
      trigger: 'blur',
    },
  ],
})
const passwordFieldType = ref('password')
const passwordToggleText = ref('Show password')

const login = async (formElement: FormInstance | undefined) => {
  if (!formElement) return
  const valid = await formElement.validate()
  if (!valid) {
    return
  }
  loading.value = true
  try {
    await store.login(form)
    router.push({ name: 'dashboard' })
  } catch (err: any) {
    console.log(err)
    ElMessage.error(err?.message || 'An error occurred while logging in')
  } finally {
    loading.value = false
  }
}

const showPassword = () => {
  if (passwordFieldType.value === 'password') {
    passwordFieldType.value = 'text'
    passwordToggleText.value = 'Hide Password'
  } else {
    passwordFieldType.value = 'password'
    passwordToggleText.value = 'Show Password'
  }
}
</script>
