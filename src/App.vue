<template>
  <LoadingScreen />
  <NavBar />
  <main>
    <HeroSection />
    <PromotionsSection />
    <CollectionsSection />
    <AboutSection />
    <ContactSection />
  </main>
  <AppFooter />
  <CartDrawer />
</template>

<script setup>
import LoadingScreen from './components/LoadingScreen.vue'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import PromotionsSection from './components/PromotionsSection.vue'
import CollectionsSection from './components/CollectionsSection.vue'
import AboutSection from './components/AboutSection.vue'
import ContactSection from './components/ContactSection.vue'
import AppFooter from './components/AppFooter.vue'
import CartDrawer from './components/CartDrawer.vue'
</script>
