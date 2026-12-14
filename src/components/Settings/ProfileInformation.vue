<template>
  <div id="profile-details" class="settings__details">
    <el-header class="d-block" :height="'70px'">
      <p class="text-bold">Profile details</p>
      <p class="smaller-text mt-1">This field is for information about you.</p>
    </el-header>

    <el-form ref="form_profile" :model="form" label-position="top" :rules="rules">
      <el-row :gutter="20">
        <el-col :md="12">
          <el-form-item label="First name" prop="first_name">
            <el-input v-model="form.first_name" type="text"></el-input>
          </el-form-item>
        </el-col>
        <el-col :md="12">
          <el-form-item label="Last name" prop="last_name">
            <el-input v-model="form.last_name" type="text"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :md="12">
          <el-form-item label="Email address" prop="email">
            <el-input v-model="form.email" type="text" disabled :readonly="true" />
          </el-form-item>
        </el-col>
        <el-col :md="12">
           <el-form-item label="Phone number" prop="phone_no">
            <el-input v-model="form.phone_no" type="text" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row v-if="form.role === 'school'" :gutter="20">
        <el-col :md="12">
          <el-form-item label="School Name" prop="school_name">
            <el-input v-model="form.school_name" type="text" />
          </el-form-item>
        </el-col>
        <el-col :md="12">
           <el-form-item label="School Address" prop="school_address">
            <el-input v-model="form.school_address" type="text"  />
          </el-form-item>
        </el-col>
      </el-row>
      <div class="actions">
        <el-button type="primary" class="text-black!" :loading="updating" :disabled="disableSave" @click="updateProfile">Save changes
        </el-button>
      </div>
    </el-form>
  </div>
</template>
<script>
// import PasswordCriteria from "../components/PasswordCriteria";
import { updateAdminProfile, getCountries } from "../../requests/onboarding";
import useImage from "@/composables/image";
// import * as actions from "@/store/action-types";
import { useAuthStore } from "../../store/auth";

const store = useAuthStore();
const { getCountryFlag } = useImage();

export default {
  name: "ProfileInformation",
  data() {
    return {
      dialogVisible: false,
      form: {
        first_name: "",
        last_name: "",
        email: "",
        role: "",
        phone_no: "",
        school_name: "",
        school_address: "",
      },
      loading: false,
      reloading: false,
      updating: false,
      countries: [],
      countriesList: [],
      rules: {
        first_name: [
          {
            required: true,
            message: "Field is required",
            trigger: "blur",
          },
        ],
        last_name: [
          {
            required: true,
            message: "Field is required",
            trigger: "blur",
          },
        ],
      },
    };
  },
  computed: {
    location() {
      // return this.$store.getters.user.eden_location
      //   ? this.$store.getters.user.eden_location
      //   : "NG";
      return store.companyProfile.country.code;
    },
    countryCode() {
      return store.companyProfile.country.code === 'NG' ? 'Nigeria' : 'Kenya'
    },
    disableSave() {
      return (
        this.form.first_name === "" ||
        this.form.last_name === "" ||
        this.form.company_role === ""
      );
    },
  },
  // watch: {
  //   getUserProfile() {
  //     this.form;
  //   },
  // },
  mounted() {
    console.log(store.authProfile);
    let { first_name, last_name, email, phone_no, role, school_name, school_address } =
      store.authProfile;
    this.form.email = email;
    this.form.first_name = first_name;
    this.form.last_name = last_name;
    this.form.role = role || "";
    this.form.phone_no = phone_no || "";
    this.form.school_name = school_name || "";
    this.form.school_address = school_address || "";
    console.log(this.form);
  },
  created() {
    getCountries().then((response) => {
      this.countries = response.data.data;
      this.countriesList = this.countries;
      console.log(response.data.data);
    });
  },
  created() {
    getCountries().then((response) => {
      this.countries = response.data.data;
      this.countriesList = this.countries;
      console.log(response.data.data);
    });
  },
  methods: {
    locationImage(location) {
      return getCountryFlag(`${location}.svg`);
    },
    //   getUserProfile() {
    //     user
    //       .userProfile(this.userId)
    //       .then((response) => {
    //         if (response.data.status) {
    //           const data = response.data.data;
    //           const profile = data.profile_details;
    //           const home_information = data.home_information;
    //           Object.keys(this.form).forEach((key) => {
    //             this.form[key] = profile[key] || home_information[key];
    //           });
    //           this.form.phone_number = this.form.phone_number.substring(3);
    //         }
    //       })
    //       .catch();
    //   },
    remoteMethod(query) {
      // options.value = data.filter((item) => item.label.startsWith(query))
      this.countriesList = this.countries.filter((country) => {
        console.log(country);
        if (country.name.toLowerCase().includes(query.toLowerCase())) {
          console.log(country.name);
          return country;
        }
      });
      console.log(this.countries);
      console.log(query);
    },
    //   getUserProfile() {
    //     user
    //       .userProfile(this.userId)
    //       .then((response) => {
    //         if (response.data.status) {
    //           const data = response.data.data;
    //           const profile = data.profile_details;
    //           const home_information = data.home_information;
    //           Object.keys(this.form).forEach((key) => {
    //             this.form[key] = profile[key] || home_information[key];
    //           });
    //           this.form.phone_number = this.form.phone_number.substring(3);
    //         }
    //       })
    //       .catch();
    //   },
    updateProfile() {
      this.$refs.form_profile.validate(async (valid) => {
        if (!valid) {
          return;
        }
        this.updating = true;
        let profile_details = {
          first_name: this.form.first_name,
          last_name: this.form.last_name,
          phone_no: this.form.phone_no,
          school_name: this.form.school_name,
          school_address: this.form.school_address,
        };
        if(this.form.role !== 'school'){
          delete profile_details.school_name
          delete profile_details.school_address
        }
        console.log(profile_details);
        try {
          await store.updateProfile({ ...this.form })
          this.updating = false;
          this.$message.success("Changes Saved");
        } catch {
          this.updating = false;
          this.$message.error("Something went wrong");
        }
        // updateAdminProfile(profile_details)
        //   .then((response) => {
        //     if (response.data.status) {
        //       this.updating = false;
        //       this.$message.success("Changes Saved");
        //       localStorage.setItem(
        //         "books-for-all-user",
        //         JSON.stringify(response.data.data),
        //       );
        //       store.$patch({ user: response.data.data });
        //       this.$emit("company");
        //     }
        //   })
        //   .catch((error) => {
        //     console.log(error);
        //     this.updating = false;
        //     this.$message.error("Something went wrong");
        //   });
      });
    },
  },
};
</script>
<style scoped>
.code,
.code input {
  border: 0px !important;
  outline: 0px !important;
  border-top: 1px solid var(--el-border-color);
}
</style>
