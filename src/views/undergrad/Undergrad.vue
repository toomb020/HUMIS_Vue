<template>
  <div>
    <h1 class="section-title">Undergraduate Students</h1>
    <div class="split">
      <div class="subnav">
        <RouterLink to="/undergrad/overview">Overview</RouterLink>
        <RouterLink to="/undergrad/advising">Advising</RouterLink>
        <RouterLink to="/undergrad/requirements">Requirements</RouterLink>
        <div>Scholarships</div>
        <div>Graduation</div>
        <div>Handbook</div>
        <div>Student Advisory Committee</div>
        <div>Phi Alpha Theta</div>
      </div>
      <RouterView />
    </div>
  </div>
</template>
