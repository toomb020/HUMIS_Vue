<template>
  <div class="site" :class="$route.meta.pageClass">
    <header><RouterLink to="/"><img v-if="$route.name === 'home'" class="header-image" src="/images/header-home.png" alt="Department of History, University of Utah — Home"><img v-else class="header-image" src="/images/header-inner.png" alt="Department of History — Home"></RouterLink><img v-if="$route.name === 'home'" class="banner" src="/images/books.png" alt="Books"><img v-if="$route.name === 'about'" class="banner" src="/images/about-banner.png" alt="Books"></header>
    <div class="utility">Campus Directory | Department Calendar | <RouterLink to="/contact-us">Contact Us</RouterLink> | U</div>
    <div class="layout">
      <aside><nav aria-label="Main navigation"><ul><li><RouterLink to="/about">About Us</RouterLink></li><li><RouterLink to="/faculty-and-staff">Faculty & Staff</RouterLink></li><li><RouterLink to="/undergrad">Undergraduate Students</RouterLink></li><li><RouterLink to="/graduate">Graduate Students</RouterLink></li><li><span>Courses & Syllabi</span></li><li><span>News & Announcements</span></li><li><span>Friends & Alumni</span></li><li><RouterLink to="/contact-us">Contact Us</RouterLink></li></ul></nav><img class="login" src="/images/login.png" alt="HUMIS and CIS login information"></aside>
      <main><RouterView /></main>
    </div>
    <div class="legal">disclaimer | text only | webmaster</div>
  <footer>380 SOUTH 1400 EAST | 211 C HALL | SALT LAKE CITY | UT | 84112 | PHONE 801.581.6121 | FAX 801.585.0580</footer>
  </div>
</template>
